"""Prepare the narrowly scoped fixes in the existing VPS analysis checkout."""
import argparse
import ast
from datetime import datetime, timezone
from pathlib import Path
import shutil

GET_REPORT = '''    def get_report_for_analysis(self, analysis_id: str) -> Any:
        stored = self.persistence_service.get_report(analysis_id=analysis_id)
        if not stored:
            raise ReportNotFoundError("Report was not found.", details={"analysis_id": analysis_id})
        saved = self.report_serializer.from_db_payload(stored)
        if self.report_serializer.REQUIRED_TOP_LEVEL_FIELDS.issubset(saved):
            return self.report_serializer.normalize_report(saved)

        # The database stores the saved narrative and findings separately from
        # company, answers and scores. Reassemble the public report contract
        # without writing a new report or replacing saved editorial content.
        report = self.generate_report_for_analysis(analysis_id, persist=False)
        for key in ("findings", "recommendations"):
            if key in saved:
                report[key] = saved[key]
        if isinstance(saved.get("summary"), str):
            report["summary"]["executive_summary"] = saved["summary"]
        if saved.get("created_at"):
            report["metadata"]["created_at"] = saved["created_at"]
        for stored_key, report_key in (
            ("estimated_roi_months", "estimated_roi_months"),
            ("estimated_time_savings_hours", "estimated_time_savings_hours_per_month"),
        ):
            if saved.get(stored_key) is not None:
                report["roi_estimate"][report_key] = saved[stored_key]
        report = self.report_serializer.normalize_report(report)
        # Preserve the existing storage metadata used by other API clients.
        for key in ("id", "pdf_path", "created_at", "quick_wins",
                    "estimated_roi_months", "estimated_time_savings_hours"):
            if key in saved:
                report[key] = saved[key]
        return report
'''


def prepare(root, work):
    work.mkdir(parents=True, mode=0o700, exist_ok=True)
    backup = work / datetime.now(timezone.utc).strftime("backup-%Y%m%dT%H%M%SZ")
    backup.mkdir(mode=0o700)
    service = root / "backend/services/reporting/report_service.py"
    source = service.read_text()
    start = source.index("    def get_report_for_analysis(")
    end = source.index("    def get_report(self,", start)
    repaired = source[:start] + GET_REPORT + source[end:]
    ast.parse(repaired)
    pdf_service = root / "backend/services/reporting/pdf_report_service.py"
    pdf_source = pdf_service.read_text()
    pdf_old = "        html = self.template.render(report)"
    pdf_new = ("        display_report = dict(report)\n"
               "        display_report[\"roi_estimate\"] = {\n"
               "            key: value for key, value in report[\"roi_estimate\"].items()\n"
               "            if key not in {\"breakdown\", \"assumptions\", \"metadata\", \"calculation_version\"}\n"
               "        }\n"
               "        html = self.template.render(display_report)")
    if pdf_new not in pdf_source:
        if pdf_source.count(pdf_old) != 1:
            raise RuntimeError("Expected existing PDF rendering point")
        pdf_source = pdf_source.replace(pdf_old, pdf_new, 1)
    ast.parse(pdf_source)
    env = root / "frontend/.env.local"
    env_lines = env.read_text().splitlines()
    if sum(line.startswith("NEXT_PUBLIC_API_BASE_URL=") for line in env_lines) != 1:
        raise RuntimeError("Expected one existing public API configuration")
    env_text = "\n".join("NEXT_PUBLIC_API_BASE_URL=" if line.startswith("NEXT_PUBLIC_API_BASE_URL=") else line
                         for line in env_lines) + "\n"
    compose = root / "compose/docker-compose.vps.yml"
    compose_text = compose.read_text()
    old = "      NEXT_PUBLIC_API_BASE_URL: /api/v1"
    new = '      NEXT_PUBLIC_API_BASE_URL: ""'
    if new not in compose_text:
        if compose_text.count(old) != 1:
            raise RuntimeError("Expected one existing frontend API environment setting")
        compose_text = compose_text.replace(old, new, 1)
    for path, text in [(service, repaired), (pdf_service, pdf_source), (env, env_text), (compose, compose_text)]:
        shutil.copy2(path, backup / path.name)
        path.write_text(text)
    (work / "report_service.py").write_text(repaired)
    (work / "pdf_report_service.py").write_text(pdf_source)
    (work / "Dockerfile.backend").write_text(
        "FROM nurovelle-backend:before-report-read-fix-20261203\n"
        "COPY report_service.py /app/backend/services/reporting/report_service.py\n"
        "COPY pdf_report_service.py /app/backend/services/reporting/pdf_report_service.py\n")
    print("Prepared report contract and same-origin API configuration; backup:", backup)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, required=True)
    parser.add_argument("--work", type=Path, required=True)
    args = parser.parse_args()
    prepare(args.root, args.work)
