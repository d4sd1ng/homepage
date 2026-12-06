"""Daily, private analytics backup and 180-day event retention on the VPS."""
from datetime import datetime, timezone
import argparse
import gzip
import os
from pathlib import Path
import shutil
import subprocess
import time

ROOT = Path(__file__).resolve().parent
COMMAND = ["docker", "compose", "--project-directory", str(ROOT), "exec", "-T", "db"]


def main(apply_retention=False):
    os.umask(0o077)
    directory = ROOT / "backups"
    directory.mkdir(mode=0o700, exist_ok=True)
    # This instance is dedicated to website statistics. Account/configuration
    # tables are preserved. Replays, recordings and marketing are not enabled.
    sql = """
    BEGIN;
    DELETE FROM event_data WHERE created_at < now() - interval '180 days';
    DELETE FROM website_event WHERE created_at < now() - interval '180 days';
    DELETE FROM session_data WHERE created_at < now() - interval '180 days';
    DELETE FROM session_link WHERE created_at < now() - interval '180 days';
    DELETE FROM session s WHERE s.created_at < now() - interval '180 days'
      AND NOT EXISTS (SELECT 1 FROM website_event e WHERE e.session_id = s.session_id);
    COMMIT;
    """
    if apply_retention:
        subprocess.run(COMMAND + ["psql", "-v", "ON_ERROR_STOP=1", "-U", "umami", "-d", "umami"],
                       input=sql.encode(), stdout=subprocess.DEVNULL, check=True)
    filename = "umami-" + datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ") + ".sql.gz"
    temporary = directory / (filename + ".tmp")
    with temporary.open("wb") as raw:
        with gzip.GzipFile(fileobj=raw, mode="wb") as output:
            process = subprocess.Popen(COMMAND + ["pg_dump", "-U", "umami", "-d", "umami"], stdout=subprocess.PIPE)
            shutil.copyfileobj(process.stdout, output)
            process.stdout.close()
            if process.wait() != 0:
                raise RuntimeError("Analytics backup failed; incomplete .tmp file retained")
    temporary.rename(directory / filename)
    if apply_retention:
        for path in directory.glob("umami-*.sql.gz"):
            if time.time() - path.stat().st_mtime > 7 * 86400:
                path.unlink()
    print("Analytics backup completed:", filename, "retention applied:", apply_retention)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply-retention", action="store_true", help="Requires explicit approval for data deletion")
    main(parser.parse_args().apply_retention)
