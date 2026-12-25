import os

import requests

from store import record_mpesa_callback


def is_mpesa_configured():
    return all(
        os.getenv(name)
        for name in (
            "DARAJA_CONSUMER_KEY",
            "DARAJA_CONSUMER_SECRET",
            "DARAJA_SHORTCODE",
            "DARAJA_PASSKEY",
        )
    )


def initiate_stk_push(phone, amount, account_reference):
    if not is_mpesa_configured():
        raise RuntimeError("M-Pesa Daraja is not configured.")
    raise RuntimeError("M-Pesa Daraja credentials are configured, but STK Push has not been implemented for the Python server.")


def record_callback(checkout_request_id, result_code, receipt=""):
    return record_mpesa_callback(checkout_request_id, result_code, receipt)
