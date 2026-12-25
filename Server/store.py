import copy
import json
import os
import secrets
import uuid
from datetime import datetime, timezone
from pathlib import Path

from seed import create_seed_data

DB_PATH = Path(__file__).parent / "data" / "db.json"


class StoreError(Exception):
    def __init__(self, message, status_code=400):
        super().__init__(message)
        self.status_code = status_code


def ensure_loaded():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    if not DB_PATH.exists():
        save_db(create_seed_data())
    with DB_PATH.open(encoding="utf-8") as file:
        return json.load(file)


def save_db(db):
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    temporary = DB_PATH.with_suffix(".json.tmp")
    with temporary.open("w", encoding="utf-8") as file:
        json.dump(db, file, indent=2)
    temporary.replace(DB_PATH)


def get_branches():
    return ensure_loaded()["branches"]


def get_groups(branch_id=""):
    db = ensure_loaded()
    if not branch_id:
        return db["groups"]
    branch = next((item for item in db["branches"] if item["id"] == branch_id), None)
    if not branch:
        return []
    return [group for group in db["groups"] if group["id"] in branch["groupIds"]]


def update_service(service_id, patch):
    db = ensure_loaded()
    for group in db["groups"]:
        service = next((item for item in group["services"] if item["id"] == service_id), None)
        if service:
            for key in ("price", "duration"):
                if key in patch:
                    service[key] = patch[key]
            for key in ("name", "detail"):
                if isinstance(patch.get(key), str) and patch[key].strip():
                    service[key] = patch[key].strip()
            save_db(db)
            return service
    return None


def get_staff(branch_id=""):
    staff = ensure_loaded()["staff"]
    return [item for item in staff if not branch_id or item["branchId"] == branch_id]


def get_booked_times(branch_id, date):
    return [
        booking["time"]
        for booking in ensure_loaded()["bookings"]
        if booking["branchId"] == branch_id and booking["date"] == date and booking["status"] != "cancelled"
    ]


def list_bookings(branch_id="", status="", date=""):
    bookings = [
        booking
        for booking in ensure_loaded()["bookings"]
        if (not branch_id or booking["branchId"] == branch_id)
        and (not status or booking["status"] == status)
        and (not date or booking["date"] == date)
    ]
    return sorted(bookings, key=lambda booking: booking.get("createdAt", ""), reverse=True)


def find_booking_by_id(booking_id):
    return next((booking for booking in ensure_loaded()["bookings"] if booking["id"] == booking_id), None)


def create_booking(payload):
    db = ensure_loaded()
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
    save_db(db)
    return booking


def update_booking(booking_id, patch):
    db = ensure_loaded()
    booking = next((item for item in db["bookings"] if item["id"] == booking_id), None)
    if not booking:
        return None
    if patch.get("status") in ("pending", "confirmed", "cancelled", "completed"):
        booking["status"] = patch["status"]
    if patch.get("depositStatus") in ("unpaid", "pending", "paid"):
        booking["depositStatus"] = patch["depositStatus"]
    if isinstance(patch.get("mpesaCheckoutRequestId"), str):
        booking["mpesaCheckoutRequestId"] = patch["mpesaCheckoutRequestId"]
    if isinstance(patch.get("mpesaReceipt"), str):
        booking["mpesaReceipt"] = patch["mpesaReceipt"]
    booking["updatedAt"] = datetime.now(timezone.utc).isoformat()
    save_db(db)
    return booking


def record_mpesa_callback(checkout_request_id, result_code, receipt=""):
    db = ensure_loaded()
    booking = next((item for item in db["bookings"] if item.get("mpesaCheckoutRequestId") == checkout_request_id), None)
    if not booking:
        return None
    booking["depositStatus"] = "paid" if result_code == 0 else "unpaid"
    if receipt:
        booking["mpesaReceipt"] = receipt
    booking["updatedAt"] = datetime.now(timezone.utc).isoformat()
    db["payments"].append({
        "checkoutRequestId": checkout_request_id,
        "bookingId": booking["id"],
        "resultCode": result_code,
        "receipt": receipt,
        "receivedAt": datetime.now(timezone.utc).isoformat(),
    })
    save_db(db)
    return booking
