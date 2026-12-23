# 🛍️ Bayt Gadgets
### E-Commerce Analytics, Returns Prediction & Business Intelligence Platform

<p align="center">
  **Turning E-Commerce Data into Smarter Business Decisions.**
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Power%20BI-F2C811?style=for-the-badge&logo=powerbi&logoColor=black" />
  <img src="https://img.shields.io/badge/Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white" />
  <img src="https://img.shields.io/badge/Scikit--Learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" />
  <img src="https://img.shields.io/badge/Tableau-E97627?style=for-the-badge&logo=tableau&logoColor=white" />
  <img src="https://img.shields.io/badge/Excel-217346?style=for-the-badge&logo=microsoftexcel&logoColor=white" />
</p>

---

## 📌 Project Overview

**Bayt Gadgets** is an integrated E-Commerce Data Analytics and Business Intelligence platform designed to transform raw business data into actionable insights, interactive visualizations, and predictive machine learning solutions.

The project brings together Data Analytics, Business Intelligence, Data Visualization, and Predictive Modeling within one interactive web experience.

Focusing on the Saudi Arabian e-commerce market, the platform explores customer behavior, order performance, delivery operations, payment methods, and product returns to support smarter, data-driven business decisions.

---

## 📊 Business Snapshot

| Business Metric | Value |
|:---|---:|
| Total Orders | 11,728 |
| Delivered Orders | 11,037 |
| Total Customers | 5,454 |
| Cities Covered | 14 |
| ML Features | 23 |
| Return Rate (Delivered Orders) | 10.59% |

---

## ✨ Platform Features

### 1. 🌐 Interactive Web Platform

A centralized web experience that connects all analytical components.

- Modern and responsive interface.
- Interactive navigation between analytical sections.
- Animated introduction and dashboard experience.
- Interactive charts and data visualizations.
- Downloadable analytical resources.
- Integrated project storytelling.

### 2. 📈 Power BI – Business Intelligence

An interactive dashboard designed to explore business performance across four analytical dimensions.

| Dashboard | Analytical Focus |
|:---|:---|
| Executive Overview | Overall business performance and KPIs |
| Logistics & Cities | Delivery performance and geographic insights |
| Returns & COD Risk | Return behavior and payment-related risks |
| Customer Loyalty | Customer purchasing behavior and loyalty |

### 3. 📗 Excel Analytics

- Structured business analysis.
- Interactive Excel workbook.
- Performance reporting.
- Business metrics exploration.

### 4. 📊 Tableau Visualization

- Interactive business visualizations.
- Trend exploration.
- Performance analysis.
- Visual exploration of business patterns.

### 5. 🤖 Machine Learning – Return Prediction

A supervised classification component developed to identify potentially returned orders.

**Models Evaluated**

- Logistic Regression
- Decision Tree
- Random Forest
- XGBoost

**Evaluation Framework**

- Accuracy
- Precision
- Recall
- F1-Score
- ROC-AUC
- Confusion Matrix

The project also explores different classification thresholds to understand the trade-off between Precision and Recall.

### 6. 🚀 Streamlit – ML Application

A dedicated interactive application for exploring and evaluating machine learning models.

**Key Capabilities**

- Model comparison.
- Classification performance evaluation.
- Confusion matrix visualization.
- Threshold exploration.
- Final test-set evaluation.
- CSV upload for new order predictions.
- Downloadable prediction results.

*Note: New-order predictions require the trained model artifact (`model.joblib`).*

---

## 🧠 Machine Learning Performance

The final model evaluation at a classification threshold of **0.45** produced the following test-set results:

| Evaluation Metric | Result |
|:---|---:|
| ROC-AUC | 63% |
| Recall | 83.0% |
| Precision | 92.0% |
| Accuracy | 78.0% |

### Model Interpretation

The results indicate limited predictive performance.

The model demonstrates some ability to identify returned orders, but its low Precision means that many orders classified as high-risk may not actually be returned.

Therefore, predictions should be interpreted as **risk-ranking signals**, not definitive decisions about individual orders.

---

## 🛠️ Technology Stack

| Category | Technologies |
|:---|:---|
| Programming | Python, JavaScript |
| Data Analysis | Pandas, NumPy |
| Machine Learning | Scikit-learn, XGBoost |
| Business Intelligence | Power BI |
| Data Visualization | Tableau, Excel, Altair |
| Web Development | HTML5, CSS3, JavaScript |
| ML Deployment | Streamlit |
| Development Tools | Jupyter Notebook, VS Code |
| Version Control | Git, GitHub |

---

## 📂 Project Architecture

```text
Bayt_Gadgets_Web/
│
├── index.html
│
├── style.css
├── extra.css
├── viz.css
│
├── app.js
├── extra.js
├── config.js
├── data.js
├── bi.js
├── ml.js
├── map.js
├── viz.js
│
├── assets/
│   ├── images/
│   ├── Power BI Dashboard.pbix
│   ├── Excel Workbook.xlsx
│   ├── Tableau Workbook.twb
│   └── Machine Learning Notebook.ipynb
│
├── streamlit/
│   ├── app.py
│   ├── results.json
│   ├── requirements.txt
│   └── charts/
│
├── start.bat
└── run_streamlit.bat
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Python 3.10+
- Git
- A modern web browser
- Required Python dependencies

### 1. Clone the Repository

```bash
git clone  https://github.com/hgameel492-stack/Bayt-Gadgets-AI-Powered-E-Commerce-Analytics-Intelligence-Platform.git
```

### 2. Navigate to the Project

```bash
cd Bayt_Gadgets_Web
```

### 3. Run the Web Platform

Open `index.html` in your browser.

Alternatively, run:

```bash
start.bat
```

### 4. Run the Streamlit Application

Navigate to the Streamlit directory:

```bash
cd streamlit
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Launch the application:

```bash
streamlit run app.py
```

### 5. Enable New Order Predictions

Place the trained model file inside the `streamlit/` directory:

```text
streamlit/
└── model.joblib
```

---

## 🎯 Business Objectives

Bayt Gadgets aims to:

- Monitor overall e-commerce business performance.
- Understand customer purchasing behavior.
- Identify factors associated with product returns.
- Analyze payment methods and Cash on Delivery risks.
- Evaluate delivery performance across cities.
- Compare classification algorithms.
- Explore predictive analytics for return-risk identification.
- Translate analytical findings into business insights.

---

## 👥 Project Team

**Bayt Gadgets – Data Team**

| Team Member |
|:---|
| Mahmoud Gamal |
| Romisaa Hesham |
| Habiba Gamal |
| Maii Ayman |
| Mostafa Rebea |

---

## 🌟 Project Vision

Bayt Gadgets demonstrates how Data Science, Business Intelligence, and Machine Learning can work together to address real-world e-commerce challenges.

By connecting business analytics with predictive modeling, the project creates a unified environment for understanding performance, exploring risks, and supporting informed decisions.

**From Raw Data to Meaningful Insights.  
From Insights to Smarter Decisions.**

---

<p align="center">
  Developed as an E-Commerce Data Analytics & Machine Learning Project.
</p>

<p align="center">
  **Bayt Gadgets | Data Team**
</p>
