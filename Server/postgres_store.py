import copy
import os
import secrets
import uuid
from datetime import datetime, timezone

from sqlalchemy import JSON, Column, Integer, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Session

from seed import create_seed_data


class StoreError(Exception):
    def __init__(self, message, status_code=400):
        super().__init__(message)
        self.status_code = status_code


class Base(DeclarativeBase):
    pass


class State(Base):
    __tablename__ = "ajova_state"

    id = Column(Integer, primary_key=True)
    data = Column(JSON, nullable=False)


engine = create_engine(os.environ["DATABASE_URL"], pool_pre_ping=True)
Base.metadata.create_all(engine)


def ensure_loaded(session):
    state = session.get(State, 1)
    if state is None:
        state = State(id=1, data=create_seed_data())
        session.add(state)
        session.commit()
    return copy.deepcopy(state.data)


def save_db(session, db):
    state = session.get(State, 1)
    state.data = db
    session.commit()


def get_branches():
    with Session(engine) as session:
        return ensure_loaded(session)["branches"]


def get_groups(branch_id=""):
    with Session(engine) as session:
        db = ensure_loaded(session)
    if not branch_id:
        return db["groups"]
    branch = next((item for item in db["branches"] if item["id"] == branch_id), None)
    if not branch:
        return []
    return [group for group in db["groups"] if group["id"] in branch["groupIds"]]


def get_staff(branch_id=""):
    with Session(engine) as session:
        staff = ensure_loaded(session)["staff"]
    return [item for item in staff if not branch_id or item["branchId"] == branch_id]


def get_booked_times(branch_id, date):
    with Session(engine) as session:
        db = ensure_loaded(session)
    return [
        booking["time"]
        for booking in db["bookings"]
        if booking["branchId"] == branch_id
        and booking["date"] == date
        and booking["status"] != "cancelled"
    ]


def list_bookings(branch_id="", status="", date=""):
    with Session(engine) as session:
        db = ensure_loaded(session)
    bookings = [
        booking
        for booking in db["bookings"]
        if (not branch_id or booking["branchId"] == branch_id)
        and (not status or booking["status"] == status)
        and (not date or booking["date"] == date)
    ]
    return sorted(bookings, key=lambda booking: booking.get("createdAt", ""), reverse=True)


def find_booking_by_id(booking_id):
    with Session(engine) as session:
        db = ensure_loaded(session)
    return next((booking for booking in db["bookings"] if booking["id"] == booking_id), None)


def create_booking(payload):
    with Session(engine) as session:
        db = ensure_loaded(session)
        branch_id = payload.get("branchId")
        branch = next((item for item in db["branches"] if item["id"] == branch_id), None)
        if not branch:
            raise StoreError("Invalid branch.")
        allowed = [service for group in db["groups"] if group["id"] in branch["groupIds"] for service in group["services"]]
        service_map = {service["id"]: service for service in allowed}
        selected = [service_map[item] for item in payload.get("serviceIds", []) if item in service_map]
        if not selected:
            raise StoreError("Select at least one valid service for this branch.")
        date, time = payload.get("date"), payload.get("time")
        if any(
            booking["branchId"] == branch_id
            and booking["date"] == date
            and booking["time"] == time
            and booking["status"] != "cancelled"
            for booking in db["bookings"]
        ):
            raise StoreError("That time slot is already requested for this branch. Please choose another time.", 409)
        booking = {
            "id": str(uuid.uuid4()),
            "ref": f"AJV-{secrets.token_bytes(2).hex().upper()}",
            "branchId": branch_id,
            "branchName": branch["name"],
            "branchPhone": branch["phone"],
            "serviceIds": [service["id"] for service in selected],
            "serviceNames": [service["name"] for service in selected],
            "lookIds": payload.get("lookIds", []),
            "name": payload["name"].strip(),
            "phone": str(payload.get("phone", "")).strip(),
            "artist": str(payload.get("artist", "")).strip(),
            "note": str(payload.get("note", "")).strip(),
            "date": date,
            "time": time,
            "status": "pending",
            "depositStatus": "unpaid",
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }
        db["bookings"].append(booking)
        save_db(session, db)
        return booking


def update_service(service_id, patch):
    with Session(engine) as session:
        db = ensure_loaded(session)
        for group in db["groups"]:
            service = next((item for item in group["services"] if item["id"] == service_id), None)
            if service:
                for key in ("price", "duration"):
                    if key in patch:
                        service[key] = patch[key]
                for key in ("name", "detail"):
                    if isinstance(patch.get(key), str) and patch[key].strip():
                        service[key] = patch[key].strip()
                save_db(session, db)
                return service
    return None


def update_booking(booking_id, patch):
    with Session(engine) as session:
        db = ensure_loaded(session)
        booking = next((item for item in db["bookings"] if item["id"] == booking_id), None)
        if not booking:
            return None
        if patch.get("status") in ("pending", "confirmed", "cancelled", "completed"):
            booking["status"] = patch["status"]
        if patch.get("depositStatus") in ("unpaid", "pending", "paid"):
            booking["depositStatus"] = patch["depositStatus"]
        for key in ("mpesaCheckoutRequestId", "mpesaReceipt"):
            if isinstance(patch.get(key), str):
                booking[key] = patch[key]
        booking["updatedAt"] = datetime.now(timezone.utc).isoformat()
        save_db(session, db)
        return copy.deepcopy(booking)


def record_mpesa_callback(checkout_request_id, result_code, receipt=""):
    with Session(engine) as session:
        db = ensure_loaded(session)
        booking = next((item for item in db["bookings"] if item.get("mpesaCheckoutRequestId") == checkout_request_id), None)
        if not booking:
            return None
        booking["depositStatus"] = "paid" if result_code == 0 else "unpaid"
        if receipt:
            booking["mpesaReceipt"] = receipt
        booking["updatedAt"] = datetime.now(timezone.utc).isoformat()
        db["payments"].append(
            {
                "checkoutRequestId": checkout_request_id,
                "bookingId": booking["id"],
                "resultCode": result_code,
                "receipt": receipt,
                "receivedAt": datetime.now(timezone.utc).isoformat(),
            }
        )
        save_db(session, db)
        return copy.deepcopy(booking)
