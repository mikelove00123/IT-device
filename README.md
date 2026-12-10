# IT Asset Hub — Enterprise IT Device Lifecycle Dashboard

A modern, bilingual (**TH / EN**), **Power BI-style Interactive Cross-Filtering** web dashboard for monitoring enterprise IT assets (`Server`, `Computer`, `Network`, `Handheld`, `Telephone`, `Printer`, `Other`) directly from `IT Devices Information.xlsx`.

## Key Features
- **Power BI-Style Cross-Filtering (6 Interactive Visuals):**
  - Fleet Age Lifecycle Donut (`< 3 Years`, `3–5 Years`, `> 5 Years`, Legacy OS alerts)
  - Category / Sheet Bar Chart (`Computer`, `Handheld`, `Telephone`, `Network`, `Printer`, `Server`, `Other`)
  - Toggleable `SubType / OS` Distribution Chart
  - Top 10 Departments Stacked Bar Chart (by Age Tier)
  - Top 10 Locations / Buildings Distribution
  - Start Year Deployment Trend Column Chart (`2012–2026`)
- **All Devices Directory:** 7 Sheet category tabs, dynamic `SubType` filter, instant search, pagination (`50 / 100 / 250 / All`), and **Slide-Over Detail Drawer**.
- **Hardware Replacement Planner:** Dedicated tabs for Active devices `> 5 Years`, `3–5 Years`, and `Legacy OS (Win7/XP)` with 1-click CSV export.
- **Strictly Read-Only & Safe:** Pulls live data from your synced Excel workbook without modifying the source file.
- **Modern UI:** Light / Dark Mode (`🌙 / ☀️`) and live `TH | EN` bilingual switcher.

## Quick Start
1. Double-click `start_web_app.bat` (or run `node server.js`).
2. Open `http://localhost:3000/` (or share your LAN IP `http://<your-ip>:3000/`).
3. Click **`📂 Open File`** to load any `.xlsx` workbook, or create `config.json` with `{"excelPath": "C:\\path\\to\\IT Devices Information.xlsx"}` for automatic live loading.

## Automated QA Verification
```bash
node tests/qa_test_suite.js
```
