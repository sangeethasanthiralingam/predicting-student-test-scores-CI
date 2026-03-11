# 🎤 Sangeetha's Viva Presentation Script

Use these notes for each slide. They are written in a natural, confident style to help you impress the examiners.

---

### Slide 1: Title Slide
"Good morning/afternoon everyone. My name is Sangeetha Santhiralingam, and today I’m presenting my project: **Student Advisor**, a machine learning system designed to predict exam scores based on student habits and behavioral data."

### Slide 2: Project at a Glance
"To start with the big picture: I worked with a massive dataset of over 900,000 student records. My best model achieved an error score (RMSE) of 8.77, which means our predictions are very close to the actual scores. Overall, the system captures 91% of the trends in the data."

### Slide 3: Why I built this (Project Goal)
"The problem is that many schools don't find out a student needs help until it's too late. My goal was to build a 'Early Warning System' that uses everyday habits like study hours and sleep to predict final outcomes so teachers can help earlier."

### Slide 4: The Data I Used
"This chart shows the data split. I used 70% of the 900,000 rows to train the brain of the AI and kept 30% back to test it. This ensures the model isn't just memorizing data, but actually learning how to predict."

### Slide 5: How it Works (Flowchart)
"Here is my technical pipeline. We take 11 student features, clean them, scale them so they are all treated equally, and finally pass them into our models to get the exam score prediction."

### Slide 6: Data Insights
"Before building the AI, I found that **Study Hours** is the biggest predictor of success. However, things like **Attendance** also play a very large role in determining a student's final score."

### Slide 7: Feature Impact
"This chart shows exactly how the model 'thinks.' You can see that Attendance and Study Hours have the highest 'Impact' on the final prediction, which matches what we see in real-world classrooms."

### Slide 8: Algorithmic Basics
"I didn't just use one type of AI. I started with simple **Decision Trees** and moved up to **Random Forests**, which use hundreds of 'mini-brains' to make the prediction more stable."

### Slide 9: My Best Model: CatBoost
"My champion model was **CatBoost**. I chose this because it is excellent at handling categorical data—like school types or peer influence—without needing complex manual preprocessing."

### Slide 10: Deep Learning (Neural Network)
"I also used a **Neural Network**. These connecting lines you see are where the AI 'learns.' It adjusts the weights of these connections until it can find deep patterns that simpler models might miss."

### Slide 11: Final Model Ranking
"I compared all my models side-by-side. As you can see, CatBoost was the most accurate, but my Neural Network and Random Forest were also very strong performers."

### Slide 12: The Final Smart Model (Ensemble)
"To get the best possible result, I combined my three best models into one **Hybrid Ensemble**. This is like asking three experts for their opinion and taking the average to reduce the chance of any single error."

### Slide 13: The Student Advisor App
"I turned my code into a real tool using **Python and Flask**. This mockup shows how a user can put in data and get a prediction in milliseconds. It’s built to be fast and production-ready."

### Slide 14: Double-Checking Results
"To make sure my results were honest, I used **5-Fold Cross-Validation**. I also stopped the training early to prevent the model from 'memorizing' the answers, a problem called overfitting."

### Slide 15: Reliable and Safe AI
"Safety is key. My app automatically fixes common errors, like keeping scores strictly between 0 and 100, and it handles new types of data gracefully to prevent the system from crashing."

### Slide 16: Where I will take this next
"In the future, I want to build a mobile app version for students and add 'Fairness Audits' to make sure the AI is treating all student groups equally."

### Slide 17: Project Closing
"I'm very proud of this journey. It taught me how AI can be a powerful tool for good in education. Thank you for your time, and I'm happy to take any questions."

### Slide 18: Development Evidence (Kaggle)
"For my technical evidence, here is a screenshot of my development environment on Kaggle, where I performed the large-scale training of these models."

### Slide 19: Lessons I Learned
"Finally, this project taught me that data scale is everything. Handling 900,000 rows was a challenge, but using an Ensemble approach made the final predictions much more reliable."

---
**💡 Tip:** speak slowly and point to the diagrams on the slides as you mention them!
