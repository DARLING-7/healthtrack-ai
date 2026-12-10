
from flask import Flask, render_template, request, jsonify
import pandas as pd
import joblib
import os

app = Flask(__name__)

# Model file paths
MODEL_PATH = "models/best_disease_model.pkl"
FEATURES_PATH = "models/symptom_features.pkl"
INFO_PATH = "models/model_info.pkl"

# Load trained model and symptom features
model = joblib.load(MODEL_PATH)
symptom_features = joblib.load(FEATURES_PATH)
model_info = joblib.load(INFO_PATH)


@app.route("/")
def home():
    return render_template(
        "index.html",
        symptoms=symptom_features
    )


@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        selected_symptoms = data.get("symptoms", [])

        # Validate empty symptom selection
        if not selected_symptoms:
            return jsonify({
                "error": "Please enter at least one symptom"
            }), 400

        # Validate submitted symptom names
        invalid_symptoms = [
            symptom for symptom in selected_symptoms
            if symptom not in symptom_features
        ]

        if invalid_symptoms:
            return jsonify({
                "error": "Invalid symptom selection"
            }), 400

        # Create model input
        input_data = pd.DataFrame(
            0,
            index=[0],
            columns=symptom_features
        )

        # Mark selected symptoms
        for symptom in selected_symptoms:
            input_data.loc[0, symptom] = 1

        # Get prediction probabilities
        probabilities = model.predict_proba(input_data)[0]

        # Get top 3 predictions
        results = sorted(
            zip(model.classes_, probabilities),
            key=lambda item: item[1],
            reverse=True
        )[:3]

        predictions = [
            {
                "disease": str(disease),
                "confidence": round(float(probability) * 100, 2)
            }
            for disease, probability in results
        ]

        return jsonify({
            "predictions": predictions,
            "disclaimer": (
                "These are educational model estimates, "
                "not medical diagnoses."
            )
        })

    except Exception:
        app.logger.exception("Prediction failed")
        return jsonify({
            "error": "Unable to predict conditions at this time"
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
