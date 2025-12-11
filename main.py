from flask import Flask, request, jsonify
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import nltk
from nltk.tokenize import word_tokenize

nltk.download('punkt')

app = Flask(__name__)

# Sample Internship Data (Usually from a Database)
internships = pd.DataFrame([
    {"id": 1, "title": "AI Engineer Intern", "company": "Google", "skills": "Machine Learning, Python, AI"},
    {"id": 2, "title": "Cybersecurity Analyst Intern", "company": "Microsoft", "skills": "Cybersecurity, Ethical Hacking, Linux"},
    {"id": 3, "title": "Data Scientist Intern", "company": "Amazon", "skills": "Data Science, Python, SQL"},
])

# Function to Recommend Internships Based on Skills
def recommend_internships(user_skills):
    vectorizer = TfidfVectorizer()
    
    # Combine user skills with internship skills
    all_skills = internships["skills"].tolist() + [user_skills]
    skill_matrix = vectorizer.fit_transform(all_skills)
    
    # Compute Cosine Similarity
    similarities = cosine_similarity(skill_matrix[-1], skill_matrix[:-1]).flatten()
    
    # Rank internships
    recommended_indices = np.argsort(similarities)[::-1]
    
    return internships.iloc[recommended_indices].to_dict(orient="records")

@app.route('/recommend', methods=['GET'])
def recommend():
    specialization = request.args.get('specialization', '')

    if not specialization:
        return jsonify({"error": "Specialization is required"}), 400

    recommendations = recommend_internships(specialization)
    return jsonify(recommendations)

if __name__ == '__main__':
    app.run(debug=True)

import org.springframework.web.client.RestTemplate;

public List<Internship> getRecommendations(String specialization) {
    String url = "http://127.0.0.1:5000/recommend?specialization=" + specialization;
    Internship[] recommendations = new RestTemplate().getForObject(url, Internship[].class);
    return Arrays.asList(recommendations);
}
