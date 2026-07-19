# 🩺 LifePredict – Lifestyle-Based Health Prediction Platform

LifePredict is a full-stack healthcare platform that leverages Machine Learning and Digital Twin concepts to predict future health risks based on lifestyle habits. Instead of only tracking health metrics, the system analyzes user behavior to provide personalized predictions, recommendations, and interactive visualizations for preventive healthcare.

---

## ✨ Features

- 🔐 Secure Authentication (JWT)
- 👤 User Profile & Lifestyle Tracking
- 📊 Interactive Health Dashboard
- 🤖 Machine Learning-based Health Prediction
- 🧬 Digital Twin Visualization
- 🔄 "What-If" Lifestyle Simulation
- 👨‍⚕️ Doctor Monitoring Dashboard
- 🚨 Health Alerts & Notifications
- 📈 Prediction History
- 📱 Responsive UI

---

## 🏗️ System Architecture

```
React.js Frontend
        │
 REST API (Express.js)
        │
 Node.js Backend
        │
 ├── MongoDB
 └── Python ML Models
```

---

## 🛠 Tech Stack

### Frontend
- React.js
- CSS
- Axios

### Backend
- Node.js
- Express.js
- JWT Authentication
- REST APIs

### Database
- MongoDB

### Machine Learning
- Python
- Scikit-learn
- TensorFlow

---

## 🚀 Core Modules

### User Authentication
- Register/Login
- JWT Authentication
- Protected Routes

### Lifestyle Tracker
Users can record:
- Sleep
- Diet
- Exercise
- Stress
- Water Intake
- BMI
- Daily Activities

### Health Prediction Engine
Machine learning predicts:
- BMI Trend
- Blood Sugar Risk
- Obesity Risk
- Cardiovascular Risk
- Overall Health Score

### Digital Twin Dashboard
A virtual representation of the user's health that updates according to lifestyle changes.

### What-If Simulation
Modify lifestyle parameters such as:
- Exercise
- Sleep
- Diet
- Stress

and instantly observe predicted future health outcomes.

### Doctor Dashboard
Doctors can:
- Monitor patient reports
- View prediction history
- Analyze long-term trends

---

## 📂 Project Structure

```
LifePredict
│
├── frontend
│   ├── src
│   ├── public
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│
├── datasets
├── train.py
├── main.py
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/<your-username>/LifePredict.git
cd LifePredict
```

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Machine Learning

```bash
pip install -r requirements.txt
python train.py
python main.py
```

---

## 🔮 Future Enhancements

- Wearable Device Integration
- Real-time Health Monitoring
- Mobile Application
- Cloud Deployment
- Advanced Deep Learning Models
- AI-powered Health Assistant

---

## 👥 Team

- Om Kumar Singh
- Hiral Rikhye
- Aditi Gautam
- Varnit Singh

---

## 📜 License

This project was developed as a Final Year B.Tech Project at Bharati Vidyapeeth College of Engineering, Pune.