# StaffSense

**StaffSense** is a full-stack web application designed to predict employee attrition using Machine Learning. It provides an intuitive interface for HR professionals to upload employee datasets, identify key features driving attrition, and train predictive models without writing code.

![Dashboard Preview](frontend/public/vite.svg) *Note: Add a screenshot of your dashboard here*

## 🚀 Features

-   **Smart Data Upload**: Drag & drop support for CSV files with automatic structure validation.
-   **Automated Analysis**: Instantly calculates Feature Importance using Random Forest to suggest the most relevant factors (e.g., Monthly Income, Age).
-   **Interactive Feature Selection**: Visual "Importance Bars" help users select the best features for training.
-   **Machine Learning Model**: Trains a Random Forest Classifier on the selected features.
-   **Advanced Analytics**:
    -   **Model Accuracy**: Real-time performance metrics.
    -   **Confusion Matrix**: Visual breakdown of True/False Positives and Negatives.
    -   **Classification Report**: Precision, Recall, and F1 Scores.
-   **Modern UI**: Dark-themed, responsive design built with React, Tailwind CSS, and Framer Motion.

## 🛠️ Tech Stack

### Backend
-   **FastAPI**: High-performance Python web framework.
-   **Scikit-Learn**: For Machine Learning algorithms (Random Forest).
-   **Pandas & NumPy**: For data manipulation.
-   **Joblib**: For model persistence (optional extension).

### Frontend
-   **React (Vite)**: Fast, modern frontend library.
-   **Tailwind CSS**: Utility-first CSS framework for styling.
-   **Recharts**: For beautiful, responsive charts.
-   **Framer Motion**: For smooth animations and transitions.
-   **Lucide React**: For consistent and clean icons.

## ⚙️ Installation & Setup

### Prerequisites
-   **Node.js** (v16+)
-   **Python** (v3.8+)

### 1. clone the repository
```bash
git clone <repository-url>
cd attr
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
pip install -r requirements.txt
```

Start the backend server:
```bash
uvicorn main:app --reload
```
The API will be available at `http://localhost:8000`.

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```

Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

## 📖 Usage Guide

1.  **Open the App**: Go to `http://localhost:5173`.
2.  **Upload Data**: Drag and drop your employee CSV file (a sample `employee_data.csv` is provided in the root).
3.  **Analyze**: Click "Analyze Data". The system will process the file and rank features by importance.
4.  **Select Features**: The left sidebar shows the target variable (auto-detected as 'Attrition'). The main area lists features ranked by predictive power. Select top features.
5.  **Train**: Click "Train Model".
6.  **Results**: View the accuracy score and confusion matrix to understand how well the model predicts attrition.

## 📂 Project Structure

```
attr/
├── backend/
│   ├── main.py           # FastAPI entry point
│   ├── ml_logic.py       # ML training and analysis variables
│   └── requirements.txt  # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/   # React components (Dashboard, FeatureSelector, etc.)
│   │   ├── App.jsx       # Main application component
│   │   └── index.css     # Global styles & Tailwind directives
│   ├── package.json      # Node.js dependencies
│   ├── tailwind.config.js# Tailwind configuration
│   └── postcss.config.js # PostCSS configuration
└── README.md             # Project documentation
```

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.
