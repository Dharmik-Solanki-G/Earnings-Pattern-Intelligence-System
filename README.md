# EPSILON: Earnings Pattern Intelligence System

![Dashboard Overview](Screenshot%202026-03-22%20174003.png)

## 🚀 Project Overview

**EPSILON** is a state-of-the-art Intelligence System designed for investment operations. It leverages advanced machine learning models and high-fidelity 3D visualizations to provide deep insights into earnings patterns, market sentiment, and predictive analytics for financial instruments.

The system is built to help analysts identify "earnings beats" before they happen by synthesizing multi-dimensional data points into intuitive, actionable signals.

---

## ✨ Key Features

### 1. **AI-Powered Prediction Engine**
- **Beat Probability (3D Gauge)**: Real-time calculation of a ticker's likelihood to exceed earnings expectations based on historical alpha and current sentiment.
- **Model Accuracy Tracking**: Constant feedback loop to validate prediction reliability.

### 2. **Signal Architecture (3D Cluster)**
- Dynamic 3D visualization of core qualitative and quantitative signals:
  - **Sentiment**: NLP-driven analysis of news and social data.
  - **Revision**: Tracking analyst estimate changes.
  - **Insider**: Monitoring executive and institutional buying/selling patterns.
  - **Momentum**: Price action and volume trend analysis.

### 3. **Earnings Surprise History (3D)**
- A voxeled 3D representation of historical surprises, allowing analysts to "walk through" the volatility and pattern of past earnings calls.

### 4. **Sector Comparison (3D Radar)**
- Comparative analysis of a company's performance metrics against its industry peers using a multi-axis 3D radar chart.

### 5. **Financial Health & Trends**
- **Historical EPS Trends**: Clear visualization of actual vs. estimated earnings.
- **Key Factor Breakdown**: Detailed list of positive and neutral drivers influencing the stock.

---

## 🛠 Tech Stack

### **Frontend**
- **React 18**: Component-based UI architecture.
- **Three.js & React-Three-Fiber**: Powering the immersive 3D visualizations.
- **Chart.js & react-plotly.js**: For precise 2D and financial charting.
- **Zustand**: Lightweight and scalable state management.
- **Vite**: Ultra-fast build tool and development server.

### **Backend**
- **FastAPI**: High-performance, asynchronous Python web framework.
- **SQLAlchemy (Async)**: Modern SQL toolkit for PostgreSQL integration.
- **Redis**: High-speed caching for ticker data and prediction results.
- **NVIDIA NIM / OpenAI**: Integrating LLMs for sentiment analysis and pattern recognition.
- **yFinance**: Real-time financial data fetching and processing.

---

## ⚙️ Setup & Installation

### Option 1: Docker (Recommended)
The easiest way to run the entire stack (PostgreSQL, Redis, Backend, and Frontend) is using Docker Compose.

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd epsilon
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in your API keys.
   ```bash
   cp .env.example .env
   ```

3. **Spin up the containers**:
   ```bash
   docker-compose up --build
   ```

4. **Access the Application**:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:8000/docs`

### Option 2: Local Development

#### **Backend**
1. Navigate to the backend directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate it: `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Run the server: `uvicorn app.main:app --reload`

#### **Frontend**
1. Navigate to the frontend directory: `cd frontend`
2. Install packages: `npm install`
3. Run dev server: `npm run dev`

---

## 📊 Configuration

Ensure the following keys are set in your `.env` file for full functionality:
- `NVIDIA_API_KEY`: For LLM-based pattern recognition.
- `NEWS_API_KEY`: For sentiment analysis data.
- `DATABASE_URL`: Connection string for PostgreSQL.
- `REDIS_URL`: Connection string for Redis.

---

## 📜 License
This project is licensed under the MIT License - see the LICENSE file for details.
