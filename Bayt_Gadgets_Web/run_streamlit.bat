@echo off
cd /d "%~dp0streamlit"
python -m pip install -r requirements.txt
python -m streamlit run app.py
pause
