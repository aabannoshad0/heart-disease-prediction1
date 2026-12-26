
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

# Load dataset
data = pd.read_csv("data/heart.csv")

# Separate input features and target
X = data.drop("target", axis=1)
y = data["target"]

# Create ML pipeline
model = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("classifier", LogisticRegression(max_iter=1000))
])

# Train the model
model.fit(X, y)

# Save trained model and feature names
joblib.dump(
    {
        "model": model,
        "features": list(X.columns)
    },
    "heart_disease_model.pkl"
)

print("Model trained successfully!")
print("Model saved as heart_disease_model.pkl")
print("Features used:", list(X.columns))

