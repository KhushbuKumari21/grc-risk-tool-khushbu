# GRC Risk Assessment & Heatmap Dashboard

This project demonstrates a **simplified Governance, Risk, and Compliance (GRC) Risk Assessment Tool** built using a **React frontend** and a **FastAPI backend**.

The application follows the standard **Likelihood × Impact** risk scoring methodology aligned with **NIST SP 800-30** guidelines. It allows users to assess risks, visualize severity using a heatmap, and export data for reporting purposes.

---

## 🎯 Project Objectives

- Capture and assess organizational risks
- Calculate risk scores using Likelihood and Impact
- Classify risks into severity levels
- Visualize risk concentration using a 5×5 heatmap
- Export risk data for audits and analysis

---

## 🚀 Key Features

- FastAPI backend with SQLite database
- React-based interactive dashboard
- Add risks using a dynamic risk assessment form
- Automatic risk score and severity calculation
- Risk table with filtering and severity-based sorting
- Summary metrics:
  - Total risks
  - High & Critical risks
  - Average risk score
- **5×5 Risk Heatmap (Likelihood × Impact)**
- Color-coded risk levels (Low, Medium, High, Critical)
- Mitigation recommendations per risk level
- **CSV export of filtered risk data**

---

## 🧮 Risk Scoring Logic

Each risk is evaluated using the formula:

Risk Score = Likelihood × Impact

### Risk Levels

| Score Range | Risk Level | Typical Action     |
| ----------- | ---------- | ------------------ |
| 1 – 5       | Low        | Accept / Monitor   |
| 6 – 12      | Medium     | Plan mitigation    |
| 13 – 18     | High       | Prioritize action  |
| 19 – 25     | Critical   | Immediate response |

Mitigation guidance is inspired by **NIST SP 800-30** risk treatment practices.

---

## 📝 Risk Input Form

Users can add risks through a React-based form (`RiskForm.js`) where they provide:

- Asset name
- Threat description
- Likelihood (1–5)
- Impact (1–5)

The form:

- Calculates risk score in real-time
- Displays risk level preview
- Sends data to the FastAPI backend via REST API

---

## 🔥 Risk Heatmap Explanation

The heatmap is a **5×5 grid** where:

- X-axis → **Impact (1–5)**
- Y-axis → **Likelihood (1–5)**
- Each cell shows the number of risks with that combination
- Cell colors represent severity (Green → Yellow → Orange → Red)

This visualization helps identify high-risk concentration areas quickly.

---

## 📂 Project Structure

grc-risk-tool-khushbu/
│
├── backend/
│ ├── app.py
│ ├── database.db
│ └── requirements.txt
│
└── grc-frontend/
├── src/
│ ├── App.js
│ ├── App.test.js
│ ├── Dashboard.js
│ ├── RiskForm.js
│ ├── index.js
│ └── package.json
│
└── README.md

---

## ▶️ Run Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload


Backend runs on:

http://localhost:8000

▶️ Run Frontend (React)
cd grc-frontend
npm install
npm start


Frontend runs on:

http://localhost:3000

📊 CSV Export
Users can export the currently filtered and sorted risk data into a CSV file directly from the dashboard. This supports:

Risk reporting

Audits & compliance review

Further analysis in Excel or BI tools

🔮 Future Enhancements

Improved UI/UX and responsiveness

Component refactoring into reusable folders

Advanced heatmap interactions (drill-down, tooltips)

Authentication and role-based access

PDF / Excel report generation
```
