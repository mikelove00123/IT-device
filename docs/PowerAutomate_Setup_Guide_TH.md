# คู่มือตั้งค่า Power Automate อัปเดต `IT Devices Information.xlsx` บน SharePoint แบบสดๆ (รองรับ Co-Authoring)

ระบบนี้ทำให้อัปเดตข้อมูลจากหน้าเว็บ `http://localhost:3000/` เข้าสู่ไฟล์ `IT Devices Information.xlsx` บน SharePoint **ได้แม้มีคนเปิดไฟล์ Excel / Teams ค้างไว้อยู่** โดย **ไม่ต้องใช้ Entra ID Client ID**

---

## ขั้นตอนที่ 0: แปลงตารางใน Excel 1 ครั้ง (ทำแค่ครั้งเดียว ไม่กระทบ Power BI)
Power Automate (`Excel Online Business`) ต้องเขียนเข้า **Excel Table** จึงต้องทำสิ่งนี้ 1 ครั้ง:
1. เปิด `IT Devices Information.xlsx` บน SharePoint / Excel
2. ไปที่ชีต **`Computer`** → คลิกเซลล์ `A1` → กด **`Ctrl + T`** → ติ๊ก *My table has headers* → กด OK
3. ไปที่แถบ **Table Design** ด้านบน → เปลี่ยนช่อง **Table Name** (ซ้ายบน) เป็น: **`tbl_Computer`**
4. *(ทำแบบเดียวกันกับชีตอื่นได้ถ้าต้องการ เช่น `tbl_Server`, `tbl_Handheld`)* แล้วกด Save ปิดไฟล์

---

## แบบที่ 1 (แนะนำ!): ใช้ License Microsoft 365 ปกติ (ฟรี 100% ไม่ต้องมี Premium)
ทุกครั้งที่กดบันทึกบนเว็บ เซิร์ฟเวอร์จะสร้างไฟล์ JSON เล็กๆ ไว้ในโฟลเดอร์ `0 IT Data/_WebApp_Queue/` ให้อัตโนมัติ ซึ่ง OneDrive จะซิงก์ขึ้น SharePoint ภายใน 1–2 วินาที แล้ว Power Automate จะทำงานต่อให้ทันที!

1. เปิด **[https://make.powerautomate.com](https://make.powerautomate.com)** → กด **+ Create** → เลือก **Automated cloud flow**
2. ตั้งชื่อ Flow: `IT-WebApp-Sync-Excel`
3. เลือก Trigger: **`When a file is created (properties only)` (SharePoint)** → กด **Create**
   - **Site Address:** เลือก SharePoint Site `IT (Datamars Thailand)`
   - **Library Name:** `Documents` (Shared Documents)
   - **Folder:** `/General/0 IT Data/_WebApp_Queue`
4. กด **+ New step** → เพิ่ม Action: **`Get file content` (SharePoint)**
   - **Site Address:** เลือก Site เดิม
   - **File Identifier:** เลือก Dynamic Content **`Identifier`** (จาก Trigger ด้านบน)
5. กด **+ New step** → เพิ่ม Action: **`Parse JSON` (Data Operation)**
   - **Content:** เลือก Dynamic Content **`File Content`** (จาก `Get file content`)
   - กด **`Use sample payload to generate schema`** แล้ว Copy JSON นี้ไปวาง:
     ```json
     {
       "action": "update",
       "sheet": "Computer",
       "name": "WST333",
       "assetNo": "02508",
       "serial": "ABC1234",
       "user": "Haluekan Tapasert",
       "apu": "-",
       "department": "ET",
       "section": "IT",
       "location": "B1",
       "startDate": "2022-07-19",
       "endDate": "",
       "status": "Active",
       "remark": "DMTH3",
       "note": "",
       "updatedBy": "haluekan.ta@company.com",
       "timestamp": "2026-12-10 09:05"
     }
     ```
6. กด **+ New step** → เพิ่ม Action: **`Update a row` (Excel Online (Business))**
   - **Location:** SharePoint Site `IT (Datamars Thailand)`
   - **Document Library:** `Documents`
   - **File:** `/General/0 IT Data/IT Devices Information.xlsx`
   - **Table:** `tbl_Computer`
   - **Key Column:** `Name`
   - **Key Value:** เลือก Dynamic Content **`name`** (จาก `Parse JSON`)
   - **ช่องที่จะอัปเดต (เลือกจาก `Parse JSON`):**
     - `User` → `user`
     - `APU` → `apu`
     - `Department` → `department`
     - `Section` → `section`
     - `Location` → `location`
     - `S/N` → `serial`
     - `Asset No.` → `assetNo`
     - `Start Date` → `startDate`
     - `End Date` → `endDate`
     - `Status` → `status`
     - `Remark` → `remark`
     - `Note` → `note`
7. กด **+ New step** → เพิ่ม Action: **`Delete file` (SharePoint)** *(ลบไฟล์คิว JSON ทิ้งหลังอัปเดตสำเร็จ เพื่อไม่ให้รกโฟลเดอร์)*
   - **Site Address:** Site เดิม
   - **File Identifier:** เลือก **`Identifier`** (จาก Trigger)
8. กด **Save** ด้านขวาบน → **เสร็จสมบูรณ์!**

> **วิธีทดสอบ:** กด **บันทึกข้อมูล** บนเว็บ `http://localhost:3000/` (แม้เปิดไฟล์ Excel ค้างอยู่ใน Teams/SharePoint!) → รอ ~5 วินาที จะเห็นช่อง `User` ของ `WST333` เด้งเปลี่ยนสดๆ ต่อหน้าคุณทันที!

---

## แบบที่ 2 (กรณีมี Power Automate Premium): ยิงตรงผ่าน HTTP Webhook
1. เข้า **[https://make.powerautomate.com](https://make.powerautomate.com)** → **+ Create** → **Instant cloud flow** → เลือก Trigger **`When an HTTP request is received`**
2. กด **`Use sample payload to generate schema`** แล้ววาง Sample JSON เดียวกับข้อ 5 ด้านบน
3. กด **+ New step** → **`Update a row` (Excel Online (Business))** ตั้งค่าเหมือนข้อ 6 ด้านบน
4. กด **+ New step** → **`Response`** (Status Code `200`, Body `{"ok": true}`)
5. กด **Save** → Copy **HTTP POST URL** ที่ระบบสร้างให้ → นำไปวางที่ปุ่ม **`⚙️` (มุมขวาบน)** ในหน้าเว็บ `http://localhost:3000/` แล้วกด **บันทึกข้อมูล**
