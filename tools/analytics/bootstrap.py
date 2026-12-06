"""Run on the VPS after the private Umami service is healthy.

Creates a random admin password and separate production/test websites.
Only public website IDs are printed; credentials stay in a mode-0600 file.
"""

import json
import os
from pathlib import Path
import secrets
from urllib.error import HTTPError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
API = "http://127.0.0.1:3301/analytics/api"


def request(path, body=None, token=None):
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    payload = json.dumps(body).encode() if body is not None else None
    with urlopen(Request(API + path, data=payload, headers=headers), timeout=30) as response:
        return json.load(response)


def main():
    os.umask(0o077)
    password_file = ROOT / ".admin-password"
    if not password_file.exists():
        password_file.write_text(secrets.token_urlsafe(32))
    if password_file.stat().st_mode & 0o077:
        raise RuntimeError("Admin password file must be private")
    password = password_file.read_text().strip()
    try:
        auth = request("/auth/login", {"username": "admin", "password": password})
    except HTTPError as error:
        if error.code != 401:
            raise RuntimeError(f"Admin login failed with HTTP {error.code}") from None
        auth = request("/auth/login", {"username": "admin", "password": "umami"})
        request("/me/password", {"currentPassword": "umami", "newPassword": password}, auth["token"])
        auth = request("/auth/login", {"username": "admin", "password": password})
    token = auth["token"]
    if auth["user"].get("passwordChangeRequired"):
        raise RuntimeError("Default password is still active; do not expose this service")
    response = request("/websites", token=token)
    websites = response["data"] if isinstance(response, dict) else response
    result = {}
    for key, name in [("production", "Nurovelle"), ("test", "Nurovelle Tests")]:
        website = next((item for item in websites if item["name"] == name), None)
        if website is None:
            website = request("/websites", {"name": name, "domain": "nurovelle.de"}, token)
        result[key] = website["id"]
    (ROOT / "websites.json").write_text(json.dumps(result, indent=2) + "\n")
    print(json.dumps(result))


if __name__ == "__main__":
    main()
