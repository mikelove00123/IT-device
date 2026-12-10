# IT Asset Management — Standard Operating Procedure (SOP)
# คู่มือมาตรฐานการปฏิบัติงานการจัดการอุปกรณ์ไอที (Web-First SOP)

**Document ID:** `SOP-IT-AM-001` | **Effective Date:** 2026-12-09 | **Primary System:** IT Asset Status Updater Web App (SharePoint Sync)  
**Owner:** IT Support & Infrastructure Team | **SLA:** Update within **2 hours** of any hardware movement

---

## 1. Mandatory Trigger Events | เหตุการณ์บังคับที่ต้องอัปเดตสถานะทันที

| Event / เหตุการณ์ | Required Web App Action (EN) | ขั้นตอนที่ต้องทำบนเว็บแอป (TH) |
|---|---|---|
| **Onboarding** (New Hire) | Search stock asset (`In Stock`) → Set Status `In Use` → Assign `firstname.lastname`, Dept & Location → Save. | ค้นหาเครื่องจาก `พร้อมใช้งาน / ในคลัง` → เปลี่ยนเป็น `ใช้งานอยู่` → กรอกชื่อผู้ใช้ แผนก สถานที่ → กดบันทึก |
| **Offboarding** (Resignation) | On notice: set `Pending Return`. Upon physical collection: set `In Stock` → **Click "Clear Current User"** → Move Location to `SVR1`. | เมื่อทราบวันลาออก: ตั้งเป็น `รอรับคืน` / เมื่อรับเครื่องคืนแล้ว: เปลี่ยนเป็น `พร้อมใช้งาน / ในคลัง` → **ล้างชื่อผู้ใช้งาน** → ย้ายไป `SVR1` |
| **Hardware Swap / Loan** | Old unit → `In Stock` or `Under Repair` (Clear User). New unit → `In Use` (or `Pending Return` for temp loan + due date in Remarks). | เครื่องเก่า → `ในคลัง` หรือ `ส่งซ่อม` (ล้างชื่อผู้ใช้) / เครื่องใหม่ → `ใช้งานอยู่` (หากยืมชั่วคราวเลือก `รอรับคืน` พร้อมระบุวันคืนในหมายเหตุ) |
| **Repair / Damage** | Set Status `Under Repair` → **Clear Current User** → **Mandatory Remarks:** Ticket #, fault description & vendor/RMA date. | เปลี่ยนเป็น `ส่งซ่อม / รอซ่อม` → **ล้างชื่อผู้ใช้งาน** → **บังคับกรอกหมายเหตุ:** เลข Ticket, อาการเสีย, ร้านซ่อม/วันที่ส่ง |
| **Retirement / Loss** | Scrap/EOL → `Retired / Disposed` (Clear User). Missing → `Lost / Stolen` (**Mandatory Remarks:** last holder & incident #; auto-alerts Teams). | ปลดระวาง → `ตัดจำหน่าย / เลิกใช้งาน` (ล้างชื่อ) / สูญหาย → `สูญหาย` (**บังคับกรอกหมายเหตุ** ผู้ถือครองล่าสุดและเลขแจ้งความ; แจ้งเตือน Teams อัตโนมัติ) |

> **Golden Rule / กฎเหล็ก:** Never edit `IT Devices Information.xlsx` manually in Excel! Always update through the **Web App** so Ghost-User checks, Mandatory Remarks, and Audit Logs run automatically.  
> *(ห้ามแก้ไขไฟล์ Excel โดยตรง ให้ทำผ่าน **เว็บแอป** เสมอ เพื่อให้ระบบตรวจสอบชื่อผู้ใช้ค้างและบันทึก Audit Log อัตโนมัติ)*

---

## 2. Data Entry Naming Conventions | มาตรฐานการกรอกข้อมูล

- **Employee Name (`Current User`):** Always use lowercase AD username format `firstname.lastname` (e.g., `haluekan.ta`, `wiriyapong.kaewja`). For shared shopfloor stations, use standard station IDs (`registration`, `oqa.dmth`, `dmth.apu101`). **Never** put `"old ..."`, `"spare"`, or `"Borrow"` in the User field — put history in `Remarks`.
  - *ชื่อผู้ใช้งาน:* ใช้รูปแบบ AD username ตัวพิมพ์เล็ก `firstname.lastname` ห้ามใส่คำว่า `old` หรือ `spare` ในช่องชื่อผู้ใช้ (ให้ใส่ในช่องหมายเหตุแทน)
- **Asset ID (`Asset No.`):** Strictly 5-digit zero-padded string (e.g., `02508`, `04304`). For VMs, use `VM-N/A`. Never reuse an Asset ID from a retired device.
  - *รหัสทรัพย์สิน:* ใช้ตัวเลข 5 หลักนำหน้าด้วย 0 เสมอ (เช่น `02508`) ห้ามนำรหัสเดิมมาใช้ซ้ำกับเครื่องใหม่
- **Department & Location:** Use only official `ORG` codes:
  - **Departments:** `IT`, `ET`, `PD`, `QA`, `QC`, `SCM`, `WH`, `HR`, `ACC`, `IM`, `PE`, `PDE`, `HSE`, `SAL`
  - **Locations:** `APU1`, `APU2`, `APU3`, `IM`, `B1`, `B2`, `B3`, `WH3`, `SVR1`, `SVR2`, `SVR3`, `IT Office`
- **Security Rule:** **NEVER** store Windows Product Keys or passwords in `Remarks` or `Specification`. Use the IT Password Vault.
  - *ความปลอดภัย:* ห้ามบันทึก Product Key หรือรหัสผ่านลงในช่องหมายเหตุโดยเด็ดขาด

---

## 3. 15-Minute Weekly Reconciliation Checklist (Every Friday, 15:00)
## เช็กลิสต์ตรวจสอบความถูกต้องประจำสัปดาห์ (ทุกวันศุกร์ 15:00 น. — ใช้เวลา 15 นาที)

- [ ] **1. Review Red Alert Banner (3 min):** Open Web App Dashboard → Check all `Lost / Stolen` and `Under Repair > 14 Days` items → Chase vendor RMA or close resolved tickets. *(ตรวจแบนเนอร์แจ้งเตือนสีแดง ติดตามเครื่องส่งซ่อมเกิน 14 วัน และเครื่องสูญหาย)*
- [ ] **2. Physical Stock Spot-Check (4 min):** Filter `In Stock` at `SVR1` → Physically count laptops/PDAs on the IT shelf against the Web App count. *(กรองสถานะ `ในคลัง` ที่ SVR1 และนับเครื่องจริงบนชั้นวางให้ตรงกับหน้าเว็บ)*
- [ ] **3. Clear Overdue Loans & Offboardings (3 min):** Filter `Pending Return` → Contact employees whose loan period ended or cross-check HR weekly offboarding list. *(กรอง `รอรับคืน` และติดตามเครื่องยืมหรือพนักงานลาออกกับฝ่าย HR)*
- [ ] **4. Fix Missing Metadata (3 min):** Search `MISSING-ID` / `MISSING-SN` in `All Devices` → Scan barcodes for newly received units and fill in missing Asset IDs/Serials. *(ค้นหา `MISSING-ID` / `MISSING-SN` เพื่อยิงบาร์โค้ดเติมข้อมูลที่ขาดให้ครบ)*
- [ ] **5. Verify Audit Logs & Backup Export (2 min):** Spot-check `Audit Logs` for the week and click `Export Excel` to archive a weekly snapshot in SharePoint `Backup/`. *(ตรวจสอบ `ประวัติการแก้ไข` ประจำสัปดาห์ และกดส่งออกไฟล์สำรองไว้ใน SharePoint)*
