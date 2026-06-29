# 🍔 GourmetAI: Intelligent Gastro-Recommender

GourmetAI is a modern, full-stack web application that provides personalized restaurant recommendations using AI. Powered by **Google Gemini**, the application analyzes the user's mood, location, budget, preferred cuisine, and search radius to recommend the most suitable dining experiences nearby.

Built with a scalable architecture, GourmetAI combines a **FastAPI** backend with a **React (Vite)** frontend, delivering both high performance and a modern user experience.

---

## 🚀 Features

- 🤖 **AI-Powered Recommendations**
  - Uses Google Gemini AI to analyze restaurant data, ratings, reviews, and user preferences.

- 🧠 **LLM Orchestration**
  - Uses LangChain to structure prompts, manage AI workflows, and generate context-aware restaurant recommendations.

- 📍 **Automatic Geolocation**
  - Detects the user's current location directly through the browser.

- 📏 **Dynamic Search Radius**
  - Adjustable search distance from **500 meters** up to **10 kilometers**.

- 💰 **Personalized Filtering**
  - Recommendations based on:
    - Mood
    - Budget
    - Preferred cuisine
    - Search radius
    - Current location

- 🎨 **Modern User Interface**
  - Premium dark theme
  - Custom WebGL animated background (`ShaderBackground`)
  - Interactive loading animations
  - Responsive design

- 🔒 **Strict API Contracts**
  - Backend and frontend communicate using **Pydantic v2** schemas for complete type safety.

---

# 🛠️ Tech Stack

## Backend

- **Framework:** FastAPI
- **Language:** Python 3.10+
- **LLM Framework:** LangChain
- **AI Model:** Google Gemini
- **Validation:** Pydantic v2
- **Environment:** Python venv + `.env`

## Frontend

- **Framework:** React
- **Bundler:** Vite
- **Styling:** Tailwind CSS
- **Icons:** Google Material Symbols
- **State Management:** React Hooks

---

# 📂 Project Structure

```text
food_ai_recommender/
│
├── app/
│   ├── api/                  # FastAPI route controllers
│   ├── core/                 # Configuration & security
│   ├── schemas/              # Pydantic request/response models
│   ├── services/             # AI logic & business services
│   └── app.py                # FastAPI entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── App.jsx           # Main application
│   │   └── main.jsx          # React entry point
│   └── index.html
│
├── .env
├── requirements.txt
└── README.md
```

---

# 🧠 AI Recommendation Pipeline

```text
User Preferences
        │
        ▼
Browser Geolocation
        │
        ▼
Nearby Restaurant Search
        │
        ▼
LangChain Prompt Pipeline
        │
        ▼
Google Gemini
        │
        ▼
Restaurant Ranking
        │
        ▼
Personalized Recommendations
```

# 💻 Getting Started

## Prerequisites

Before starting, make sure you have installed:

- Python **3.10+**
- Node.js **18+**
- npm
- A Google Gemini API Key

---

# ⚙️ Backend Setup

Navigate to the backend directory:

```bash
cd app
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment:

### Windows

```bash
.venv\Scripts\activate
```

### macOS / Linux

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file:

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Start the development server:

```bash
uvicorn app:app --reload
```

Backend will be available at:

```
http://localhost:8000
```

---

# ⚛️ Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend will be available at:

```
http://localhost:5173
```

---

# 🔄 Application Flow

1. User grants location permission.
2. Browser retrieves current coordinates.
3. User selects:
   - Mood
   - Cuisine
   - Budget
   - Search radius
4. Frontend sends request to FastAPI.
5. FastAPI collects nearby restaurant data.
6. Google Gemini analyzes restaurants.
7. Personalized recommendations are returned.
8. Frontend displays the ranked restaurant list.

---

# 📦 Environment Variables

Create a `.env` file inside the backend directory.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

# 🖥️ Screenshots

<p align="center">
  <img src="screenshots/home.png" width="45%">
  <img src="screenshots/recommendations.png" width="45%">
</p>

---

# 🛡️ License

This project is licensed under the **MIT License**.

Feel free to use, modify, and distribute it.