🛍️ Bayt Gadgets

E-Commerce Orders, Returns & Business Intelligence Platform

Turning E-Commerce Data into Smarter Business Decisions.

Bayt Gadgets is an integrated E-Commerce Data Analytics and Business Intelligence project designed to transform raw business data into meaningful insights, interactive dashboards, and predictive machine learning solutions.

The platform combines Data Analytics, Business Intelligence, Data Visualization, and Machine Learning in one interactive experience.

---

🚀 Project Overview

The project focuses on analyzing e-commerce orders, customer behavior, delivery performance, payment methods, and product returns across the Saudi Arabian market.

It provides multiple analytical tools and dashboards to help understand business performance, identify operational risks, and support data-driven decision-making.

✨ Key Features

1. Interactive Web Platform

- Modern, responsive user interface.
- Interactive navigation between analytical tools.
- Animated introduction and dashboard experience.
- Interactive data visualization.
- Downloadable analytical resources.
- Integrated project storytelling experience.

2. Power BI Dashboard

An interactive business intelligence dashboard covering:

- Executive Overview.
- Logistics & Cities Performance.
- Returns & Cash on Delivery (COD) Risk.
- Customer Loyalty Analysis.

3. Excel Analytics

- Interactive Excel workbook.
- Business performance analysis.
- Structured analytical reporting.

4. Tableau Visualization

- Interactive data visualization.
- Business trends and performance exploration.

5. Machine Learning – Return Prediction

A predictive machine learning component designed to identify potentially returned orders.

Models Evaluated:

- Logistic Regression.
- Decision Tree.
- Random Forest.
- XGBoost.

Evaluation Metrics:

- Accuracy.
- Precision.
- Recall.
- F1-Score.
- ROC-AUC.
- Confusion Matrix.

The project also includes threshold exploration to understand the trade-off between precision and recall.

6. Streamlit ML Application

A dedicated Streamlit application featuring:

- Model comparison.
- Performance evaluation.
- Confusion matrix visualization.
- Threshold exploration.
- Final test-set evaluation.
- CSV upload for new order predictions (when the trained model file is provided).
- Downloadable prediction results.

---

📊 Dataset Overview

The project covers e-commerce business data with the following scope:

Metric| Value
Total Orders| 11,728
Delivered Orders| 11,037
Customers| 5,454
Cities| 14
Machine Learning Features| 23
Return Rate (Delivered Orders)| 10.59%

Business dimensions include:

- Orders and returns.
- Customers and demographics.
- Products and categories.
- Payment methods.
- Marketing channels.
- Delivery performance.
- Return reasons.
- Geographic analysis.

---

🧠 Machine Learning Results

Four classification algorithms were evaluated to identify potential returned orders.

The final test evaluation at a 0.45 threshold achieved:

Metric| Result
ROC-AUC| 62.93%
Recall| 65.13%
Precision| 13.64%
Accuracy| 55.08%

Important: The model has limited predictive power. Its output should be treated as a risk-ranking signal rather than a definitive decision about an individual order.

---

🛠️ Technologies & Tools

Category| Technologies
Programming| Python, JavaScript
Data Analysis| Pandas, NumPy
Machine Learning| Scikit-learn, XGBoost
Visualization| Power BI, Tableau, Excel
Web Development| HTML5, CSS3, JavaScript
ML Deployment| Streamlit
Data Visualization| Altair
Development| Jupyter Notebook, VS Code
Version Control| Git & GitHub

---

📂 Project Structure

Bayt_Gadgets_Web/
│
├── index.html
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
│   ├── Images & Media
│   ├── Power BI Dashboard (.pbix)
│   ├── Excel Workbook (.xlsx)
│   ├── Tableau Workbook (.twb)
│   └── Machine Learning Notebook (.ipynb)
│
├── streamlit/
│   ├── app.py
│   ├── results.json
│   ├── requirements.txt
│   └── charts/
│
├── start.bat
└── run_streamlit.bat

---

💻 Installation & Usage

1. Clone the Repository

git clone https://github.com/YOUR-USERNAME/Bayt_Gadgets_Web.git

2. Navigate to the Project Directory

cd Bayt_Gadgets_Web

3. Run the Web Application

Make sure Python is installed, then run:

python -m http.server 8000

Open your browser:

http://localhost:8000

Alternatively, run "start.bat" on Windows.

4. Run the Streamlit Application

Navigate to the Streamlit directory:

cd streamlit

Install dependencies:

pip install -r requirements.txt

Run the application:

streamlit run app.py

Note: To enable predictions on new orders, place the trained "model.joblib" file inside the "streamlit/" directory.

---

🎯 Business Objectives

The project aims to:

- Understand overall e-commerce performance.
- Identify factors associated with product returns.
- Analyze customer purchasing behavior.
- Evaluate payment methods and COD-related risks.
- Monitor delivery performance across cities.
- Compare machine learning classification models.
- Support business decisions through predictive analytics.

---

👥 Project Team

Bayt Gadgets – Data Team

- Romisaa Hesham
- Habiba Gamal
- Maii Ayman
- Mahmoud Gamal
- Mostafa Rebea

---

🌟 Project Vision

Bayt Gadgets demonstrates how Data Science and Business Intelligence can work together to solve real-world business challenges.

From raw data to meaningful insights. From insights to smarter decisions.

---

Developed as an E-Commerce Data Analytics & Machine Learning project.
