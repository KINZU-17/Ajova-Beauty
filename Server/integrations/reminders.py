import os

import requests


def send_booking_reminder(channel, to, message):
    if channel == "whatsapp":
        if not os.getenv("WA_PHONE_NUMBER_ID") or not os.getenv("WA_ACCESS_TOKEN"):
            raise RuntimeError("WhatsApp Cloud API is not configured.")
    elif channel == "sms":
        if not os.getenv("AT_USERNAME") or not os.getenv("AT_API_KEY"):
            raise RuntimeError("Africa's Talking SMS is not configured.")
    else:
        raise RuntimeError("Unsupported reminder channel.")
    raise RuntimeError("Reminder provider credentials are present, but sending has not been implemented for the Python server.")
