# Jotish Astrology | Admin Portal 🪐

A premium, React-based internal employee directory and admin dashboard built for the **Jotish Frontend Developer Internship** assignment. 

While Jotish is a leading online astrology platform, this specific application serves as an enterprise-grade internal tool. It securely fetches remote team data from a REST API, features interactive data visualizations, global mapping, and identity verification via webcam.

## 🔗 Live Demo

[Launch Application](https://jotish-intern-assignment.vercel.app/)

## ✨ Features & Deliverables

- **Authentication** — Login screen with simulated network latency, error handling, and toast notifications.
- **Employee Directory** — Dynamic table populated from the backend API with avatars and UI micro-interactions.
- **Identity Verification** — Webcam capture using `react-webcam`, with captured data passed through React Router state.
- **Salary Analytics** — Interactive charts powered by `recharts` to visualize compensation data.
- **Global Map** — Interactive map using `react-leaflet` and CartoDB tiles with custom markers.

## 🚀 Tech Stack

- React 18 + Vite
- Tailwind CSS (styling)
- React Router v6
- Axios (HTTP)
- Recharts (charts)
- React-Leaflet (maps)
- React-Webcam (media capture)
- react-hot-toast (notifications)

---

## 📸 Application Gallery

*(Note to reviewer: Screenshots of the end-to-end flow)*

### 1. Secure Authentication Portal
![Login Screen](./src/Jotish_Screenshots/login.png)

### 2. Employee Directory Dashboard
![Dashboard Screen](./src/Jotish_Screenshots/dashboard.png)

### 3. Global Office Distribution Map
![Map Screen](./src/Jotish_Screenshots/map.png)

### 4. Salary Analytics Chart
![Chart Screen](./src/Jotish_Screenshots/chart.png)

### 5. Identity Verification (Webcam Capture)
![Webcam Screen](./src/Jotish_Screenshots/camera.png)

### 6. Verification Success
![Success Screen](./src/Jotish_Screenshots/success.png)

### Video link
[Watch Video](https://drive.google.com/file/d/1xIxGAHnfhaAS4eJm4ROHEc2rKtoyBdVR/view?usp=sharing)

---
## 🛠️ Getting Started

Prerequisites: Node.js (recommended v16+)

1. Clone the repository

```bash
git clone https://github.com/Direct25/jotish-intern-assignment.git
cd jotish-intern-assignment
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

Open the app at the URL printed by Vite (usually `http://localhost:5173`).

## Test Credentials

Use the sample account provided in the assignment to access protected routes:

- Username: `testuser`
- Password: `Test123`

If you need different credentials or an authentication mock, update the login logic in `src/pages/Login.jsx`.

## Notes

- The project expects a backend API for employee data. See `src/service/api.js` to adjust endpoints.
- Screenshots are optional and only for reviewer convenience — they are stored in `Jotish_Screenshots/` if available.

---

