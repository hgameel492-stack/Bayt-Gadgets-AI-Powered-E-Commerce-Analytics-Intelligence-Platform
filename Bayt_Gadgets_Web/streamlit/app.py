import json
from pathlib import Path
import altair as alt
import pandas as pd
import streamlit as st

HERE = Path(__file__).parent
R = json.loads((HERE / "results.json").read_text())
MODELS = {m["name"]: m for m in R["models"]}
KEYS = [("acc", "Accuracy"), ("pre", "Precision"), ("rec", "Recall"), ("f1", "F1"), ("auc", "ROC AUC")]

st.set_page_config(page_title="Bayt Gadgets | Return Prediction", layout="wide")
st.title("Bayt Gadgets | Order Return Prediction")
st.caption(f"{R['delivered']:,} delivered orders · return rate {R['rate']:.1f}% · {R['features']} features · time split "
           f"{R['split'][0]:,} / {R['split'][1]:,} / {R['split'][2]:,}")

name = st.radio("Model", list(MODELS), horizontal=True)
m = MODELS[name]
st.subheader(f"{name} · validation results")
for col, (key, label) in zip(st.columns(5), KEYS):
    base = MODELS["Logistic Regression"][key]
    col.metric(label, f"{m[key]:.1%}", None if name == "Logistic Regression" else f"{(m[key] - base) * 100:+.1f} pts vs LR")

left, right = st.columns(2)
with left:
    st.markdown("**Confusion matrix**")
    st.table(pd.DataFrame([[m["tn"], m["fp"]], [m["fn"], m["tp"]]],
                          index=["Actual: keep", "Actual: return"], columns=["Predicted: keep", "Predicted: return"]))
with right:
    metric = st.selectbox("Compare the four models by", [label for _, label in KEYS], index=4)
    key = {label: k for k, label in KEYS}[metric]
    df = pd.DataFrame({"Model": list(MODELS), metric: [v[key] for v in MODELS.values()]})
    st.altair_chart(alt.Chart(df).mark_bar().encode(
        x=alt.X(f"{metric}:Q", scale=alt.Scale(domain=[0, 1])), y=alt.Y("Model:N", sort="-x", title=None),
        color=alt.condition(alt.datum.Model == name, alt.value("#8b5cf6"), alt.value("#c9c3da"))))

st.subheader("Threshold explorer (Logistic Regression, validation)")
th = {t[0]: t[1:] for t in R["thresholds"]}
t = st.select_slider("Threshold", options=list(th), value=R["chosen"])
for col, label, value in zip(st.columns(3), ["Precision", "Recall", "F1"], th[t]):
    col.metric(label, f"{value:.1%}")

T = R["test"]
st.subheader("Final model on unseen test data (threshold 0.45)")
values = {"ROC AUC": T["auc"], "Recall": T["tp"] / (T["tp"] + T["fn"]), "Precision": T["tp"] / (T["tp"] + T["fp"]),
          "Accuracy": (T["tp"] + T["tn"]) / sum(T[k] for k in ("tp", "tn", "fp", "fn"))}
for col, (label, value) in zip(st.columns(4), values.items()):
    col.metric(label, f"{value:.1%}")
st.info("The signal is weak (ROC AUC about 0.63): use the score to rank orders by risk, not to judge a single order.")

with st.expander("Charts from the notebook"):
    cols = st.columns(3)
    for i, f in enumerate(sorted((HERE / "charts").glob("*.png"))):
        cols[i % 3].image(str(f), caption=f.stem)

st.subheader("Predict new orders")
model_file = HERE / "model.joblib"
if not model_file.exists():
    st.warning("To enable predictions, copy model.joblib from Colab (/content/deployment) into this folder.")
else:
    import joblib
    model = joblib.load(model_file)
    file = st.file_uploader("Upload orders CSV (same columns as sample_orders.csv)", type=["csv"])
    if file is not None:
        data = pd.read_csv(file)
        missing = [c for c in model.feature_names_in_ if c not in data.columns]
        if missing:
            st.error("Missing columns: " + ", ".join(missing))
            st.stop()
        prob = model.predict_proba(data[model.feature_names_in_])[:, 1]
        data["ReturnProbability"] = prob
        data["PredictedIsReturned"] = (prob >= R["chosen"]).astype(int)
        c1, c2, c3 = st.columns(3)
        c1.metric("Total Orders", len(data))
        c2.metric("Potential Returns", int(data["PredictedIsReturned"].sum()))
        c3.metric("Flagged %", round(data["PredictedIsReturned"].mean() * 100, 2))
        st.dataframe(data.sort_values("ReturnProbability", ascending=False))
        st.download_button("Download CSV", data.to_csv(index=False), "predictions.csv")
