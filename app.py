from flask import Flask, request, jsonify
import pandas as pd
import re
import string
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from flask_cors import CORS

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Allow cross-origin requests

# Load dataset
df = pd.read_csv("C:/Users/baava/Downloads/spam.csv", encoding='latin-1')

# Preprocess dataset
df = df.iloc[:, :2]
df.columns = ['label', 'message']
df['label'] = df['label'].map({'ham': 0, 'spam': 1})

# Text preprocessing function
def preprocess_text(text):
    text = text.lower()
    text = re.sub(f"[{string.punctuation}]", "", text)
    return text

df['message'] = df['message'].apply(preprocess_text)

# Split data
X_train, X_test, y_train, y_test = train_test_split(df['message'], df['label'], test_size=0.2, random_state=42)

# Convert text to numerical features
vectorizer = TfidfVectorizer(stop_words='english')
X_train_tfidf = vectorizer.fit_transform(X_train)

# Train model
model = MultinomialNB()
model.fit(X_train_tfidf, y_train)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    email_subject = preprocess_text(data.get("subject", ""))
    email_body = preprocess_text(data.get("body", ""))
    
    # Combine subject and body
    full_text = email_subject + " " + email_body
    input_tfidf = vectorizer.transform([full_text])
    
    prediction = model.predict(input_tfidf)[0]
    result = "Spam" if prediction == 1 else "Not Spam"
    
    return jsonify({"prediction": result})

if __name__ == '__main__':
    app.run(debug=True)
