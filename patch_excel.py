# Surgical In-Place Excel Patcher for IT Devices Information.xlsx
# Preserves ALL 10 sheets (including MAC, Note, ORG), ALL formulas (=DATEDIF...),
# ALL formatting/colors, and 100% Power BI (.pbix) compatibility.
# Reads JSON payload from stdin: { excelPath, action: "update"|"add", record: {...} }

import sys
import json
import datetime
import openpyxl

def parse_date(val):
    if not val:
        return None
    s = str(val).strip()
    for fmt in ("%Y-%m-%d", "%m/%d/%Y", "%d/%m/%Y"):
        try:
            return datetime.datetime.strptime(s[:10], fmt)
        except ValueError:
            pass
    return s

def norm_header(h):
    return " ".join(str(h or "").replace("\n", " ").split()).strip().lower()

def find_col(header_map, *candidates):
    for c in candidates:
        k = c.lower()
        if k in header_map:
            return header_map[k]
    return None

def main():
    raw = sys.stdin.read()
    payload = json.loads(raw)
    excel_path = payload["excelPath"]
    action = payload.get("action", "update")
    rec = payload["record"]
    sheet_name = rec.get("sheet", "Computer")

    wb = openpyxl.load_workbook(excel_path)
    if sheet_name not in wb.sheetnames:
        print(json.dumps({"ok": False, "error": f"Sheet '{sheet_name}' not found in workbook"}))
        sys.exit(1)

    ws = wb[sheet_name]
    header_map = {}
    for col_idx in range(1, ws.max_column + 1):
        hv = norm_header(ws.cell(row=1, column=col_idx).value)
        if hv:
            header_map[hv] = col_idx

    col_no = find_col(header_map, "no")
    col_name = find_col(header_map, "device name", "name") if sheet_name == "Network" else find_col(header_map, "name")
    col_user = find_col(header_map, "user", "guacamole user", "name") if sheet_name == "Telephone" else find_col(header_map, "user", "guacamole user", "terminal user")
    col_apu = find_col(header_map, "apu")
    col_dept = find_col(header_map, "department", "section")
    col_section = find_col(header_map, "section")
    col_loc = find_col(header_map, "location")
    col_sn = find_col(header_map, "s/n", "serial")
    col_asset = find_col(header_map, "asset no.")
    col_start = find_col(header_map, "start date")
    col_end = find_col(header_map, "end date")
    col_status = find_col(header_map, "status")
    col_remark = find_col(header_map, "remark")
    col_note = find_col(header_map, "note")
    col_type = find_col(header_map, "type")
    col_subtype = find_col(header_map, "subtype")
    col_subtype2 = find_col(header_map, "subtype2")

    target_row = None

    if action == "add":
        target_row = ws.max_row + 1
        if col_no:
            ws.cell(row=target_row, column=col_no, value=target_row - 1)
        if col_type:
            ws.cell(row=target_row, column=col_type, value=rec.get("type") or sheet_name)
        if col_subtype:
            ws.cell(row=target_row, column=col_subtype, value=rec.get("subType") or sheet_name)
        if col_subtype2:
            ws.cell(row=target_row, column=col_subtype2, value=rec.get("subType2") or sheet_name)
        if col_name:
            ws.cell(row=target_row, column=col_name, value=rec.get("name", ""))
    else:
        # Match existing row: prefer exact match on (No + Name) or Name or Asset No.
        want_no = str(rec.get("no", "")).strip()
        want_name = str(rec.get("name", "")).strip().lower()
        want_asset = str(rec.get("assetNo", "")).strip().lower()

        # Pass 1: exact Name + No match
        for r in range(2, ws.max_row + 1):
            r_name = str(ws.cell(row=r, column=col_name).value or "").strip().lower() if col_name else ""
            r_no = str(ws.cell(row=r, column=col_no).value or "").strip() if col_no else ""
            if want_name and r_name == want_name and (not want_no or r_no == want_no):
                target_row = r
                break

        # Pass 2: exact Name match
        if target_row is None and want_name and col_name:
            for r in range(2, ws.max_row + 1):
                r_name = str(ws.cell(row=r, column=col_name).value or "").strip().lower()
                if r_name == want_name:
                    target_row = r
                    break

        # Pass 3: exact Asset No. match
        if target_row is None and want_asset and col_asset:
            for r in range(2, ws.max_row + 1):
                r_asset = str(ws.cell(row=r, column=col_asset).value or "").strip().lower()
                if r_asset == want_asset:
                    target_row = r
                    break

        if target_row is None:
            print(json.dumps({"ok": False, "error": f"Row for '{rec.get('name')}' not found in sheet '{sheet_name}'"}))
            sys.exit(1)

    # Apply cell updates surgically
    if col_user and "user" in rec:
        ws.cell(row=target_row, column=col_user, value=rec["user"])
    if col_apu and "apu" in rec:
        ws.cell(row=target_row, column=col_apu, value=rec["apu"])
    if col_dept and "department" in rec:
        ws.cell(row=target_row, column=col_dept, value=rec["department"])
    if col_section and col_section != col_dept and "section" in rec:
        ws.cell(row=target_row, column=col_section, value=rec["section"])
    if col_loc and "location" in rec:
        ws.cell(row=target_row, column=col_loc, value=rec["location"])
    if col_sn and "serial" in rec:
        ws.cell(row=target_row, column=col_sn, value=rec["serial"])
    if col_asset and "assetNo" in rec:
        ws.cell(row=target_row, column=col_asset, value=rec["assetNo"])
    if col_start and "startDate" in rec:
        dt = parse_date(rec["startDate"])
        cell = ws.cell(row=target_row, column=col_start, value=dt)
        if isinstance(dt, datetime.datetime):
            cell.number_format = "M/D/YYYY"
    if col_end and "endDate" in rec:
        dt = parse_date(rec["endDate"])
        cell = ws.cell(row=target_row, column=col_end, value=dt)
        if isinstance(dt, datetime.datetime):
            cell.number_format = "M/D/YYYY"
    if col_status and "status" in rec:
        ws.cell(row=target_row, column=col_status, value=rec["status"])
    if col_remark and "remark" in rec:
        ws.cell(row=target_row, column=col_remark, value=rec["remark"])
    if col_note and "note" in rec:
        ws.cell(row=target_row, column=col_note, value=rec["note"])

    wb.save(excel_path)

    # Verify by reading back the exact updated cell
    wb_check = openpyxl.load_workbook(excel_path, read_only=True, data_only=False)
    ws_check = wb_check[sheet_name]
    verified_user = ws_check.cell(row=target_row, column=col_user).value if col_user else None
    verified_status = ws_check.cell(row=target_row, column=col_status).value if col_status else None
    wb_check.close()

    print(json.dumps({
        "ok": True,
        "sheet": sheet_name,
        "row": target_row,
        "verifiedUser": verified_user,
        "verifiedStatus": verified_status
    }, ensure_ascii=False))

if __name__ == "__main__":
    main()
