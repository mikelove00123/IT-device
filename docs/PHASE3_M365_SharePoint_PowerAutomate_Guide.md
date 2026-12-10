# PHASE 3: Web-First Microsoft 365 Automation Architecture
**Primary Interface:** IT Asset Status Updater Web App (`app/index.html`, hosted on SharePoint / Azure Static Web Apps / Internal IIS)  
**Mobile Fallback:** Microsoft Forms  
**Database:** `IT Devices Information.xlsx` (Excel Table `tbl_IT_Assets` & `tbl_Audit_Logs` on SharePoint Online)  
**Orchestration:** Power Automate + Microsoft Teams / Outlook

---

## 0. Prerequisite: Prepare `IT Devices Information.xlsx` on SharePoint
Before building the flows, convert the cleaned master sheet into a **structured Excel Table** (`Insert → Table`):
- **Table 1:** `tbl_IT_Assets` — Required columns:
  `AssetID`, `SerialNumber`, `DeviceName`, `DeviceType`, `Model`, `CurrentUser`, `Department`, `Location`, `Status`, `StatusChangedDate`, `Remarks`, `LastUpdatedBy`, `LastUpdatedTimestamp`
- **Table 2:** `tbl_Audit_Logs` — Required columns:
  `Timestamp`, `UpdatedBy`, `AssetID`, `DeviceName`, `OldStatus`, `NewStatus`, `OldUser`, `NewUser`, `Location`, `Remarks`

---

## 1. Web App Primary Trigger & Microsoft Forms Fallback Fields

### A. Primary Path: Web App JSON Payload (`POST` to Power Automate HTTP Webhook)
In the Web App (`☁️ SharePoint Settings`), paste the Power Automate HTTP POST URL. Every **Save Changes** click sends:
```json
{
  "assetId": "02508",
  "serialNumber": "14BQDJ4",
  "deviceName": "WST333",
  "newStatus": "In Stock",
  "currentUser": "",
  "department": "IT",
  "location": "SVR1",
  "remarks": "Returned from offboarding ticket #INC-4021",
  "lastUpdatedBy": "haluekan.ta@company.com",
  "lastUpdatedTimestamp": "2026-12-09 16:45"
}
```

### B. Mobile / Quick-Entry Fallback: Microsoft Forms Schema
Create a Form named **"IT Asset Status Update (อัปเดตสถานะอุปกรณ์ไอที)"** (Internal org-only so `Responder's Email` is captured automatically):

| # | Question (EN / TH) | Field Type | Required | Validation / Options |
|---|---|---|---|---|
| 1 | `Asset ID or Serial Number / รหัสทรัพย์สิน หรือ Serial Number` | Text | **Yes** | Exact Asset No. (e.g., `02508`) or S/N |
| 2 | `New Status / สถานะใหม่` | Choice (Dropdown) | **Yes** | `In Use`, `In Stock`, `Under Repair`, `Pending Return`, `Reserved`, `Retired / Disposed`, `Lost / Stolen` |
| 3 | `Current User / ผู้ใช้งานปัจจุบัน` | Text | No | Leave blank for Stock/Repair/Retired (`firstname.lastname`) |
| 4 | `Department / แผนก` | Choice / Text | No | `IT`, `PD`, `QA`, `SCM`, `WH`, `ET`, `ACC`, `HR`, `IM`, `PE`, `PDE` |
| 5 | `Location / สถานที่` | Choice | **Yes** | `APU1`, `APU2`, `APU3`, `IM`, `B1`, `B2`, `B3`, `WH3`, `SVR1`, `SVR2`, `SVR3`, `IT Office` |
| 6 | `Remarks / หมายเหตุ` | Long Text | Conditional* | **Mandatory** for `Under Repair` & `Lost / Stolen` (Branching rule) |

---

## 2. Power Automate Flow 1: Real-Time SharePoint Excel Updater

### Trigger (Web-First Primary)
- **Trigger:** `When an HTTP request is received` (Method: `POST`, Who can trigger: Anyone in tenant / Signed URL)
  - *(For the Forms fallback flow, duplicate this flow with trigger `When a new response is submitted` → Action `Get response details`.)*

### Step-by-Step Actions & Expressions

1. **Action: Initialize Variable — `varLookupKey`** (String)
   - Value: `trim(coalesce(triggerBody()?['assetId'], triggerBody()?['serialNumber']))`

2. **Action: List rows present in a table** (`Excel Online (Business)`)
   - Location: SharePoint Site → Document Library → `IT Devices Information.xlsx`
   - Table: `tbl_IT_Assets`

3. **Action: Filter array (`Filter_Matching_Row`)**
   - From: `outputs('List_rows_present_in_a_table')?['body/value']`
   - Filter Query (Advanced Mode):
     ```
     @or(
       equals(toLower(trim(string(item()?['AssetID']))), toLower(variables('varLookupKey'))),
       equals(toLower(trim(string(item()?['SerialNumber']))), toLower(variables('varLookupKey')))
     )
     ```

4. **Condition: `Check_Row_Found`**
   - Expression: `length(body('Filter_Matching_Row'))` **is greater than** `0`
   - **If No:** Return HTTP `404` JSON `{ "error": "Asset not found" }` and notify technician.
   - **If Yes:** Proceed to Step 5.

5. **Action: Compose — `varCleanedUser`** (Ghost-Assignment Enforcement at Server Level)
   ```
   if(
     contains(createArray('In Stock','Under Repair','Retired / Disposed'), triggerBody()?['newStatus']),
     '',
     triggerBody()?['currentUser']
   )
   ```

6. **Action: Compose — `varTimestampTH`** (Thailand ICT `YYYY-MM-DD HH:MM`)
   ```
   convertFromUtc(utcNow(), 'SE Asia Standard Time', 'yyyy-MM-dd HH:mm')
   ```

7. **Action: Update a row** (`Excel Online (Business)`)
   - Table: `tbl_IT_Assets`
   - Key Column: `AssetID`
   - Key Value: `first(body('Filter_Matching_Row'))?['AssetID']`
   - Mapped Fields:
     - `Status`: `triggerBody()?['newStatus']`
     - `CurrentUser`: `outputs('varCleanedUser')`
     - `Department`: `triggerBody()?['department']`
     - `Location`: `triggerBody()?['location']`
     - `Remarks`: `triggerBody()?['remarks']`
     - `StatusChangedDate`: `if(equals(first(body('Filter_Matching_Row'))?['Status'], triggerBody()?['newStatus']), first(body('Filter_Matching_Row'))?['StatusChangedDate'], convertFromUtc(utcNow(), 'SE Asia Standard Time', 'yyyy-MM-dd'))`
     - `LastUpdatedBy`: `triggerBody()?['lastUpdatedBy']`
     - `LastUpdatedTimestamp`: `outputs('varTimestampTH')`

8. **Action: Add a row into a table** (`tbl_Audit_Logs`)
   - Appends `Timestamp`, `UpdatedBy`, `AssetID`, `DeviceName`, `OldStatus`, `NewStatus`, `OldUser`, `NewUser`, `Location`, `Remarks`.

9. **Condition: Immediate `Lost / Stolen` Security Alert**
   - Expression: `equals(triggerBody()?['newStatus'], 'Lost / Stolen')`
   - **If Yes:**
     - **Post adaptive card in a chat or channel (Microsoft Teams)** → `#IT-Asset-Alerts` (High Importance)
     - **Send an email (V2) (Office 365 Outlook)** → To: `IT Manager; Security/HR`
     - Subject: `[URGENT] IT Asset Marked LOST / STOLEN: @{triggerBody()?['deviceName']} (@{triggerBody()?['assetId']})`

10. **Action: Response (HTTP 200 OK)**
    - Body: `{ "status": "ok", "updatedAt": "@{outputs('varTimestampTH')}" }`

---

## 3. Power Automate Flow 2: Daily 14-Day Overdue Repair & Lost Escalation
- **Trigger:** `Recurrence` — Every Day at `08:30` (`SE Asia Standard Time`, UTC+7).
- **Action 1:** `List rows present in a table` (`tbl_IT_Assets`).
- **Action 2:** `Filter array` (`Overdue_Repairs_Or_Lost`):
  ```
  @or(
    equals(item()?['Status'], 'Lost / Stolen'),
    and(
      equals(item()?['Status'], 'Under Repair'),
      less(item()?['StatusChangedDate'], addDays(convertFromUtc(utcNow(), 'SE Asia Standard Time', 'yyyy-MM-dd'), -14))
    )
  )
  ```
- **Condition:** `length(body('Overdue_Repairs_Or_Lost'))` **is greater than** `0`.
- **If Yes:**
  1. `Create HTML table` from `body('Overdue_Repairs_Or_Lost')` (Columns: `AssetID`, `DeviceName`, `Status`, `StatusChangedDate`, `Location`, `Remarks`).
  2. `Post message in a chat or channel` (Microsoft Teams → `#IT-Support-Ops`) with the alert summary.
  3. `Send an email (V2)` to `IT Support Lead` & `IT Manager` with subject:
     `[Daily IT Asset Escalation] @{length(body('Overdue_Repairs_Or_Lost'))} Devices Lost or Under Repair > 14 Days`.
