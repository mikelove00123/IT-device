# PHASE 1: Data Audit & Cleanup Report
**Source File:** `IT Devices Information.xlsx` (SharePoint Master Inventory)  
**Audit Date:** 2026-12-09  
**Scope:** 10 Worksheets (7 Primary Asset Sheets = **980 Hardware/VM Assets** + 1 MAC Register = 8 entries + 2 Reference Sheets: `Note`, `ORG`)

---

## 1. Workbook Structure Overview

| Sheet Name | Row Count | Primary Asset Scope | Key Structural Issue |
|---|---:|---|---|
| `Server` | 20 | 18 Servers (6 Hardware, 12 Virtual) + 2 NAS | 100% missing Serial Numbers; duplicate `No.` (`15`, `18`) |
| `Computer` | 572 | Desktops, Laptops, AIOs, Mini PCs, NUCs, VMs | 340+ missing S/Ns, 95+ missing Asset Nos., ghost users on `Cut Off` rows, plaintext Windows keys |
| `Network` | 100 | 37 Switches + 63 Access Points (Legacy & Meraki) | No `Asset No.` or `Serial` column; MAC stored in `Remark` |
| `Handheld` | 103 | 36 PDAs, 44 Tablets, 23 Mobiles | No `Serial` column (mixed into `Remark`); 6 blank statuses; duplicate Asset No. `03363` |
| `Telephone` | 103 | 5 Public Address/Paging + 98 Desk/DECT Phones | No `Asset No.` or `Serial` column; 8 ghost users on `Inactive` rows |
| `Printer` | 70 | 11 Office Printers + 59 Zebra/Honeywell Label Printers | 60/70 missing `Asset No.`; duplicate S/N `18J191903172` |
| `Other` | 12 | 12 HR Fingerscan Biometric Units | 100% missing `Name`, `Serial`, `Asset No.`; Row 2 has `"In"` in `No.` |
| `MAC` | 8 | Wi-Fi MAC Register (2 Mobile, 5 IoT, 1 PDA) | Supplementary table; Row 10 missing `No.` and `MAC` |
| `Note` / `ORG` | — | Legacy status definitions & ORG/Location diagram | Legacy 3-state model (`Active`, `Inactive`, `Cut Off`) is too ambiguous |
| **TOTAL** | **980** (+8 MAC) | **Enterprise IT Asset Estate** | **Requires unified schema & 7-state lifecycle** |

---

## 2. Critical Data Anomalies Identified

### A. Missing Asset IDs (`Asset No.`) & Serial Numbers (`S/N`)
- **Servers (`Server`):** 20/20 missing `Serial`; Row 3 (`HP ProLiant DL380 G5`) has `Asset No. = n/a`.
- **Computers (`Computer`):** ~340+ missing `S/N` (including recent 2023–2026 rows like `WST355`–`WST360`, `WST381`–`WST405`, `WST577`, `WST602`); ~95+ missing `Asset No.`; model codes entered in `S/N` (`QCT2150` on `WST548`, `QCM1250` on `WST560`).
- **Network & Telephone:** 203/203 records have **no `Asset No.` or `Serial` column** in the sheet schema.
- **Handhelds (`Handheld`):** 53/103 missing `Asset No.`; serial numbers are buried inside free-text `Remark` cells alongside user names (`Orathai S.`, `keith.james`) and status notes (`Damaged/Lost`).
- **Printers (`Printer`) & Other (`Other`):** 60/70 printers missing `Asset No.` and 22/70 missing `Serial`; 12/12 Fingerscan units missing `Asset No.`, `Serial`, and `Name`.

### B. Duplicate Entries (Asset IDs, Serial Numbers & Hostnames)
- **16 Duplicate `Asset No.` values**, including **active collisions**:
  - `00118` → `Computer!R39` (`WST064`, Active) & `Computer!R78` (`WST105`, Active)
  - `00226` → `Computer!R88` (`WST115`, Active) & `Computer!R294` (`WST319`, Active)
  - `00253` → `Computer!R43` (`WST069`, Cut Off), `R296` (`WST321`, Active), `R299` (`WST325`, Active)
  - `01586` → `Computer!R200` (`WST227`, Active) & `Computer!R519` (`WST549`, Active, S/N `H6KXD93`)
  - `01666` → `Computer!R209` (`WST236`, Active) & `Computer!R295` (`WST320`, Active, same user `suthida.pinta`, same S/N `7KY61D3`)
  - `01687` → `Computer!R211` (`WST238`, Active) & `Computer!R216` (`WST243`, Active)
  - `04124` → `Computer!R545` (`WST575`, Inactive) & `Computer!R552` (`WST581`, Active, same S/N `99JX1J4`)
  - `03363` → `Handheld!R21` (`MBL027`, Samsung Galaxy A12) & `Handheld!R26` (`MBL032`, Zebra TC21) — **two different devices!**
  - Retired-vs-Reused collisions: `00116`, `00172`, `00239`, `00535`, `00598`, `00986`, `01073`, `01470`.
- **Duplicate Serial Numbers:** `PC0WH95L`, `PC0TFN8R`, `J3JJX53`, `H6KXD93`, `7KY61D3`, `99JX1J4`, and `18J191903172` (`Printer!R37` Active vs `R67` Inactive).
- **Duplicate Hostnames:** `WST115` (`Computer!R88–R89`), `VMWare Esxi` (`Server!R2–R3`), `DMTH-FAC1-SW01` (`Network!R2–R3`), `DMTH-FAC1-SW02` (`Network!R4, R7`), `th-lpn-ap17` (`Network!R69–R70`).

### C. Conflicting Statuses, Ghost Assignments & Security Risks
- **20 Blank Statuses:** 14 rows in `Computer` (`WST213`, `WST525`, `WST567`–`WST572`, `WST586`, `WST588`, `WST591`–`WST592`, `WST595`, `WST602`) and 6 rows in `Handheld` (`MBL105`–`MBL110`).
- **Active but Damaged / Offline / Repair:** `Server!R3` (`Host (Offline)` = Active), `Computer!R280` (`WST305`, `Wise (Damage)` = Active), `Handheld!R20` (`MBL026`, `Damage` = Active), `Handheld!R30` (`MBL036`, `Screen Damage` = Active), `Handheld!R94` (`MBL100`, `new repair` = Active).
- **Ghost Active (Spare/Unassigned marked Active):** 50+ devices marked `Active` have `Spare`, `Spared`, `IT`, `VACANCY`, or blank `User` (including brand-new stock `WST597`–`WST601`).
- **Ghost Assignments (Retired/Inactive with Employee Name still attached):** 35+ `Cut Off` computers and 8 `Inactive` telephones still list previous employee names.
- **Impossible Dates (`End Date < Start Date`):** `WST097` (Start `1/22/2020`, End `10/25/2019`), `WST189` (Start `1/22/2020`, End `2/9/2019`), `WST200` (Start `6/16/2020`, End `2/9/2019`).
- **Security Exposure:** Plaintext Windows Product Keys in `WST240`, `WST303`, `WST543`, `WST553` and plaintext password (`Password: dla`) in cell comment `Computer!F113` — **must be purged immediately** and moved to an IT Password Vault.

---

## 3. Standardized 7-State Asset Lifecycle

| Standardized Status (EN) | Standardized Status (TH) | Clear Operational Definition | `Current User` Rule |
|---|---|---|---|
| `In Use` | ใช้งานอยู่ | Actively deployed to an employee, workstation, production line, or infrastructure rack | **Required** (Employee or Shared Station ID) |
| `In Stock` | พร้อมใช้งาน / ในคลัง | Ready-to-deploy spare or newly received unit stored in IT/SVR inventory | **Must be BLANK** (No ghost user) |
| `Under Repair` | ส่งซ่อม / รอซ่อม | Damaged, faulty, or sent to vendor/IT bench for hardware repair | **Clear User**; `Remarks` **Mandatory** |
| `Pending Return` | รอรับคืน | Temporarily loaned/borrowed or awaiting collection from offboarding employee | **Required** (Current holder) |
| `Reserved` | จองไว้แล้ว | Allocated for upcoming onboarding, project rollout, or pending physical verification | Optional (Target user/dept in Remarks) |
| `Retired / Disposed` | ตัดจำหน่าย / เลิกใช้งาน | End-of-life, decommissioned (`Cut Off`), replaced, or scrapped | **Must be BLANK**; `End Date` required |
| `Lost / Stolen` | สูญหาย | Missing during audit or reported lost/stolen | Last known holder in `Remarks` (**Mandatory**) |

---

## 4. Cleaned Summary Table (Device Type × Standardized Status)

| Device Type | In Use | In Stock | Under Repair | Pending Return | Reserved | Retired / Disposed | Lost / Stolen | **Total** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop / Workstation | 392 | 27 | 1 | 6 | 6 | 25 | 0 | **457** |
| Laptop | 54 | 27 | 0 | 6 | 3 | 18 | 0 | **108** |
| Virtual Machine (VM) | 5 | 1 | 0 | 0 | 1 | 0 | 0 | **7** |
| Server (Hardware / Virtual) | 17 | 0 | 0 | 0 | 0 | 1 | 0 | **18** |
| NAS Storage | 2 | 0 | 0 | 0 | 0 | 0 | 0 | **2** |
| Network (Switch) | 18 | 1 | 0 | 0 | 0 | 18 | 0 | **37** |
| Network (Access Point) | 34 | 4 | 0 | 0 | 0 | 25 | 0 | **63** |
| Handheld (PDA) | 32 | 0 | 3 | 0 | 0 | 0 | 1 | **36** |
| Handheld (Tablet) | 26 | 18 | 0 | 0 | 0 | 0 | 0 | **44** |
| Handheld (Mobile) | 14 | 9 | 0 | 0 | 0 | 0 | 0 | **23** |
| Telephone (Desk / DECT) | 88 | 9 | 0 | 0 | 0 | 1 | 0 | **98** |
| Public Address (Paging) | 5 | 0 | 0 | 0 | 0 | 0 | 0 | **5** |
| Printer (Normal Office) | 11 | 0 | 0 | 0 | 0 | 0 | 0 | **11** |
| Printer (Label - Zebra/Honeywell) | 52 | 6 | 0 | 0 | 0 | 1 | 0 | **59** |
| Fingerscan / Biometric (`Other`) | 12 | 0 | 0 | 0 | 0 | 0 | 0 | **12** |
| **GRAND TOTAL** | **762** | **102** | **4** | **12** | **10** | **89** | **1** | **980** |
| **Share (%)** | **77.8%** | **10.4%** | **0.4%** | **1.2%** | **1.0%** | **9.1%** | **0.1%** | **100.0%** |

> *Note: An additional 8 supplementary rows exist in the `MAC` Wi-Fi Register sheet (2 Mobile, 5 IoT, 1 PDA), which should be merged into the `WiFi_MAC` column of the master asset table rather than maintained as a separate disconnected tab.*
