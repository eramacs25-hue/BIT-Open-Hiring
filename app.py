"""
Domain 1: AI & Data Intelligence
A beginner-friendly intent classifier for a student support assistant.
This is a local demo, not a production chatbot or a Salesforce integration.
"""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

training_examples = [
    ("How do I prepare for my exam?", "study"),
    ("Give me a revision plan", "study"),
    ("I need help with assignments", "assignment"),
    ("How do I submit my homework?", "assignment"),
    ("I feel stressed about college", "wellbeing"),
    ("I am worried about my studies", "wellbeing"),
    ("When is the library open?", "campus"),
    ("Where can I find campus facilities?", "campus"),
]

texts, labels = zip(*training_examples)
assistant_model = Pipeline([
    ("tfidf", TfidfVectorizer()),
    ("classifier", LogisticRegression(max_iter=1000))
])
assistant_model.fit(texts, labels)

responses = {
    "study": "Try breaking your revision into small topics and taking short breaks. Start with the topic you find most difficult.",
    "assignment": "Check the assignment instructions and deadline first. Then divide the work into research, drafting, and review.",
    "wellbeing": "Consider speaking with a trusted person, faculty mentor, or campus support service. You do not have to manage every concern alone.",
    "campus": "Please check your institution's official website or student office for the latest campus information."
}

print("Student Support Assistant")
print("Type a question, or type 'quit' to exit.")
while True:
    question = input("\nYou: ").strip()
    if question.lower() in {"quit", "exit"}:
        print("Assistant: Goodbye!")
        break
    if not question:
        print("Assistant: Please enter a question.")
        continue
    category = assistant_model.predict([question])[0]
    confidence = max(assistant_model.predict_proba([question])[0])
    print(f"Assistant ({category}, demo confidence {confidence:.2f}): {responses[category]}")
    print("Note: This is a small demonstration model; verify important information.")
