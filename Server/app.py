import os
import secrets
from datetime import datetime, timezone
from urllib.parse import quote

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

from integrations.mpesa import initiate_stk_push, is_mpesa_configured, record_callback
from integrations.reminders import send_booking_reminder

if os.getenv("DATABASE_URL"):
    from postgres_store import (
        StoreError,
        create_booking,
        find_booking_by_id,
        get_booked_times,
        get_branches,
        get_groups,
        get_staff,
        list_bookings,
        update_booking,
        update_service,
    )
else:
    from store import (
        StoreError,
        create_booking,
        find_booking_by_id,
        get_booked_times,
        get_branches,
        get_groups,
        get_staff,
        list_bookings,
        update_booking,
        update_service,
    )

load_dotenv()

app = Flask(__name__)
cors_origin = os.getenv("CORS_ORIGIN", "http://localhost:5173")
CORS(app, resources={r"/api/*": {"origins": [origin.strip() for origin in cors_origin.split(",")]}})


def require_admin():
    expected = os.getenv("ADMIN_API_KEY")
    if not expected:
        return jsonify(error="ADMIN_API_KEY is not set in Server/.env."), 503
    if request.headers.get("x-admin-key") != expected:
        return jsonify(error="Unauthorized admin key."), 401
    return None


@app.get("/api/health")
def health():
    return jsonify(
        ok=True,
        service="ajova-beauty-server",
        runtime="python-flask",
        storage="postgresql" if os.getenv("DATABASE_URL") else "json",
        mpesaConfigured=is_mpesa_configured(),
        time=datetime.now(timezone.utc).isoformat(),
    )


@app.get("/api/branches")
def branches():
    return jsonify(branches=get_branches())


@app.get("/api/services")
def services():
    return jsonify(groups=get_groups(request.args.get("branch", "")))


@app.patch("/api/services/<service_id>")
def patch_service(service_id):
    auth_error = require_admin()
    if auth_error:
        return auth_error
    body = request.get_json(silent=True) or {}
    patch = {}
    if "price" in body and (body["price"] is None or (isinstance(body["price"], (int, float)) and body["price"] >= 0)):
        patch["price"] = body["price"]
    if "duration" in body and (body["duration"] is None or (isinstance(body["duration"], (int, float)) and body["duration"] > 0)):
        patch["duration"] = body["duration"]
    if isinstance(body.get("name"), str):
        patch["name"] = body["name"]
    if isinstance(body.get("detail"), str):
        patch["detail"] = body["detail"]
    updated = update_service(service_id, patch)
    if not updated:
        return jsonify(error="Service not found."), 404
    return jsonify(service=updated)


@app.get("/api/staff")
def staff():
    return jsonify(staff=get_staff(request.args.get("branch", "")))


@app.get("/api/slots")
def slots():
    branch_id = request.args.get("branch", "")
    date = request.args.get("date", "")
    if not branch_id or len(date) != 10:
        return jsonify(error="Provide valid branch and date (YYYY-MM-DD)."), 400
    return jsonify(branchId=branch_id, date=date, bookedTimes=get_booked_times(branch_id, date))


@app.post("/api/bookings")
def bookings_create():
    body = request.get_json(silent=True) or {}
    if not body.get("branchId") or not isinstance(body.get("serviceIds"), list) or not body["serviceIds"]:
        return jsonify(error="branchId and serviceIds are required."), 400
    if not isinstance(body.get("name"), str) or not body["name"].strip():
        return jsonify(error="Customer name is required."), 400
    try:
        booking = create_booking(body)
    except StoreError as error:
        return jsonify(error=str(error)), error.status_code
    message = "\n".join(
        [
            f"Hello {booking['branchName']}, I requested a booking.",
            f"Ref: {booking['ref']}",
            f"Services: {', '.join(booking['serviceNames'])}",
            f"Name: {booking['name']}",
            f"When: {booking['date']} at {booking['time']}",
            *([f"Preferred artist: {booking['artist']}"] if booking["artist"] else []),
            *([f"Note: {booking['note']}"] if booking["note"] else []),
        ]
    )
    return (
        jsonify(
            booking=booking,
            whatsappUrl=f"https://wa.me/{booking['branchPhone']['wa']}?text={quote(message)}",
        ),
        201,
    )


@app.get("/api/bookings")
def bookings_list():
    auth_error = require_admin()
    if auth_error:
        return auth_error
    return jsonify(
        bookings=list_bookings(
            request.args.get("branch", ""),
            request.args.get("status", ""),
            request.args.get("date", ""),
        )
    )


@app.patch("/api/bookings/<booking_id>")
def booking_update(booking_id):
    auth_error = require_admin()
    if auth_error:
        return auth_error
    updated = update_booking(booking_id, request.get_json(silent=True) or {})
    if not updated:
        return jsonify(error="Booking not found."), 404
    return jsonify(booking=updated)


@app.post("/api/payments/mpesa/stk-push")
def mpesa_stk_push():
    body = request.get_json(silent=True) or {}
    booking = find_booking_by_id(body.get("bookingId"))
    if not booking:
        return jsonify(error="Booking not found."), 404
    try:
        result = initiate_stk_push(
            body.get("phone") or booking.get("phone"),
            body.get("amount") or 500,
            booking["ref"],
        )
    except Exception as error:
        return jsonify(error=str(error)), getattr(error, "status_code", 400)
    update_booking(
        booking["id"],
        {"depositStatus": "pending", "mpesaCheckoutRequestId": result.get("CheckoutRequestID")},
    )
    return jsonify(ok=True, mpesa=result)


@app.post("/api/payments/mpesa/callback")
def mpesa_callback():
    callback = (request.get_json(silent=True) or {}).get("Body", {}).get("stkCallback", {})
    if callback.get("CheckoutRequestID"):
        items = callback.get("CallbackMetadata", {}).get("Item", [])
        receipt = next((str(item["Value"]) for item in items if item.get("Name") == "MpesaReceiptNumber"), "")
        record_callback(callback["CheckoutRequestID"], callback.get("ResultCode"), receipt)
    return jsonify(ResultCode=0, ResultDesc="Accepted")


@app.post("/api/reminders/send")
def reminders_send():
    auth_error = require_admin()
    if auth_error:
        return auth_error
    body = request.get_json(silent=True) or {}
    booking = find_booking_by_id(body.get("bookingId"))
    if not booking:
        return jsonify(error="Booking not found."), 404
    if not booking.get("phone"):
        return jsonify(error="Booking has no phone number."), 400
    message = f"Reminder: Your {booking['branchName']} appointment ({booking['ref']}) is on {booking['date']} at {booking['time']}."
    try:
        result = send_booking_reminder(body.get("channel", "sms"), booking["phone"], message)
    except Exception as error:
        return jsonify(error=str(error)), getattr(error, "status_code", 400)
    return jsonify(ok=True, result=result)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "4000")))
