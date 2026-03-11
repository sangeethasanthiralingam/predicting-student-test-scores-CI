const PptxGenJS = require("pptxgenjs");
const path = require("path");

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_16x9"; // 10" x 5.625"
pptx.title = "PLATINUM VIVA: Student Exam Score Prediction";

// DESIGN SYSTEM
const FONT = "Times New Roman";
const COLORS = {
    NAVY: "002147",
    GOLD: "B8860B", // Dark Gold
    WHITE: "FFFFFF",
    TEXT: "333333",
    GRAY: "F4F4F4",
    ROYAL: "003366"
};

// MASTER SLIDE HELPER
function createBaseSlide(title, subtitle = "") {
    let slide = pptx.addSlide();
    slide.background = { color: COLORS.WHITE };

    // Header Bar
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: COLORS.NAVY } });
    slide.addText(title, {
        x: 0.5, y: 0.1, w: 9.0, h: 0.6,
        fontSize: 36, bold: true, color: COLORS.WHITE,
        fontFace: FONT, align: "left"
    });

    if (subtitle) {
        slide.addText(subtitle, {
            x: 0.5, y: 0.85, w: 9.0, h: 0.3,
            fontSize: 18, italic: true, color: COLORS.ROYAL, fontFace: FONT
        });
    }

    // Sidebar line
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.05, h: 5.625, fill: { color: COLORS.GOLD } });

    // Bottom border
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 5.5, w: 10, h: 0.125, fill: { color: COLORS.NAVY } });

    return slide;
}

// ---------------------------------------------------------------------------
// SLIDE 1: TITLE SLIDE
// ---------------------------------------------------------------------------
let s1 = pptx.addSlide();
try {
    s1.addImage({ path: path.join(__dirname, "bg_title.png"), x: 0, y: 0, w: 10, h: 5.625 });
} catch (e) { }
s1.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 5.625, fill: { color: "FFFFFF", transparency: 15 } });
s1.addText("STUDENT ADVISOR: EXAM SCORE PREDICTION", {
    x: 1.0, y: 1.2, w: 8.0, h: 1.0, fontSize: 38, bold: true, color: COLORS.NAVY, align: "center", fontFace: FONT
});
s1.addText("Smart Student Advisor & Prediction System", {
    x: 1.0, y: 2.1, w: 8.0, h: 0.5, fontSize: 24, italic: true, color: COLORS.ROYAL, align: "center", fontFace: FONT
});
s1.addShape(pptx.ShapeType.line, { x: 2.5, y: 2.8, w: 5.0, h: 0, line: { color: COLORS.GOLD, width: 2 } });
s1.addText("Sangeetha Santhiralingam | ST20343610\nCourse: CI Final VIVA | 2026", {
    x: 1.0, y: 3.5, w: 8.0, h: 1.0, fontSize: 22, color: COLORS.TEXT, align: "center", fontFace: FONT
});

// ---------------------------------------------------------------------------
// SLIDE 2: EXECUTIVE SUMMARY
// ---------------------------------------------------------------------------
let s2 = createBaseSlide("Project at a Glance", "Important numbers from my work");
const metrics = [
    { label: "Dataset Size", val: "900,000+", sub: "Observations" },
    { label: "Best RMSE", val: "8.7738", sub: "CatBoost (Gold)" },
    { label: "R² Accuracy", val: "91%", sub: "Trend Coverage" },
    { label: "Features", val: "11", sub: "Predictive Inputs" }
];
metrics.forEach((m, i) => {
    let xPos = 0.5 + (i * 2.3);
    s2.addShape(pptx.ShapeType.rect, { x: xPos, y: 2.0, w: 2.1, h: 2.5, fill: { color: COLORS.GRAY }, line: { color: COLORS.GOLD, width: 2 } });
    s2.addText(m.val, { x: xPos, y: 2.5, w: 2.1, h: 0.6, fontSize: 32, bold: true, color: COLORS.NAVY, align: "center", fontFace: FONT });
    s2.addText(m.label, { x: xPos, y: 3.2, w: 2.1, h: 0.4, fontSize: 18, bold: true, align: "center", fontFace: FONT });
    s2.addText(m.sub, { x: xPos, y: 3.6, w: 2.1, h: 0.3, fontSize: 14, italic: true, align: "center", fontFace: FONT });
});

// ---------------------------------------------------------------------------
// SLIDE 3: PROBLEM & MISSION
// ---------------------------------------------------------------------------
let s3 = createBaseSlide("Project Goal", "What we are solving and why");
s3.addText([
    { text: "The Problem:", options: { bold: true, color: COLORS.ROYAL, fontSize: 24, break: true } },
    { text: "Schools need better tools to find students who might need help early.", options: { fontSize: 20, break: true } },
    { text: " \nOur Goal:", options: { bold: true, color: COLORS.ROYAL, fontSize: 24, break: true } },
    { text: "Build a smart system that looks at student habits to predict scores.", options: { fontSize: 20 } }
], { x: 0.8, y: 1.5, w: 8.4, h: 2.2, fontFace: FONT, color: COLORS.TEXT, lineSpacing: 30 });

s3.addShape(pptx.ShapeType.rect, { x: 0.8, y: 4.0, w: 8.4, h: 1.2, fill: { color: COLORS.GRAY }, line: { color: COLORS.GOLD, width: 1 }, round: true });
s3.addText([
    { text: "Kaggle Playground Series 2026 Context:", options: { bold: true, color: COLORS.NAVY, fontSize: 16, break: true } },
    { text: "This project follows the spirit of the Kaggle Playground Series, providing an approachable dataset to practice and perfect Machine Learning skills. Our goal: Predict students' test scores.", options: { fontSize: 14, italic: true } }
], { x: 1.0, y: 4.1, w: 8.0, h: 1.0, fontFace: FONT });

// ---------------------------------------------------------------------------
// SLIDE 4: THE DATA SCALE
// ---------------------------------------------------------------------------
let s4 = createBaseSlide("The Data I Used", "Looking at over 900,000 student records");
s4.addTable([
    [{ text: "Dimension", options: { bold: true, fill: COLORS.NAVY, color: COLORS.WHITE } }, { text: "Value", options: { bold: true, fill: COLORS.NAVY, color: COLORS.WHITE } }],
    ["Training Observations", "630,000 Rows"],
    ["Test Observations", "270,000 Rows"],
    ["Target Scale", "0 - 100 (Exam Score points)"],
    ["Missing Values", "Verified 0.00% (High Data Integrity)"],
    ["Predictor Type", "Behavioral (Habits) + Contextual (School/Peer)"]
], { x: 0.8, y: 1.6, w: 5.5, fontSize: 18, fontFace: FONT, border: { pt: 0.5, color: "#CCCCCC" }, rowH: 0.61 });

s4.addChart(pptx.ChartType.pie, [
    { name: "Split", labels: ["Training (70%)", "Testing (30%)"], values: [630000, 270000] }
], { x: 6.5, y: 1.8, w: 3.2, h: 3.2, showLegend: true, legendPos: "b", chartColors: [COLORS.NAVY, COLORS.GOLD], dataLabelColor: COLORS.WHITE });

// ---------------------------------------------------------------------------
// SLIDE 5: PREPROCESSING PIPELINE
// ---------------------------------------------------------------------------
let s5 = createBaseSlide("How it Works", "A simple 4-step process for score prediction");

// Visual Flow Diagram
const steps = ["INPUT", "PROCESS", "SCALE", "PREDICT"];
const stepDesc = ["11 Student Features", "Text to Numbers", "Equalize Values", "Final Exam Score"];
const colors = [COLORS.NAVY, COLORS.GOLD, COLORS.ROYAL, COLORS.GOLD];

steps.forEach((step, i) => {
    let x = 0.8 + (i * 2.2);
    // Box
    s5.addShape(pptx.ShapeType.rect, { x: x, y: 1.8, w: 1.8, h: 1.5, fill: { color: colors[i] }, line: { color: COLORS.TEXT, width: 1 } });
    // Title
    s5.addText(step, { x: x, y: 1.9, w: 1.8, h: 0.4, fontSize: 18, bold: true, color: COLORS.WHITE, align: "center", fontFace: FONT });
    // Description
    s5.addText(stepDesc[i], { x: x, y: 2.3, w: 1.8, h: 1.0, fontSize: 14, color: COLORS.WHITE, align: "center", fontFace: FONT });
    // Arrow
    if (i < 3) {
        s5.addShape(pptx.ShapeType.rightArrow, { x: x + 1.85, y: 2.3, w: 0.3, h: 0.4, fill: { color: "#CCCCCC" } });
    }
});

s5.addText("Outcome: A streamlined pipeline that converts raw student data into a smart prediction.", {
    x: 1.0, y: 3.8, w: 8.0, h: 0.5, fontSize: 20, italic: true, align: "center", fontFace: FONT, color: COLORS.TEXT
});

// ---------------------------------------------------------------------------
// SLIDE 6: DATA INSIGHTS
// ---------------------------------------------------------------------------
let s6 = createBaseSlide("Exploratory Data Insights", "Identifying Linear and Non-Linear Correlations");
s6.addChart(pptx.ChartType.bar, [
    { name: "Correlation r", labels: ["Study Hours", "Attendance", "Sleep", "Age"], values: [0.76, 0.36, 0.17, 0.01] }
], { x: 5.0, y: 1.5, w: 4.5, h: 3.5, showLegend: false, chartColors: [COLORS.GOLD] });
s6.addText("Discovery: Study Hours (0.76) serves as the primary linear anchor. Attendance follows as the critical behavioral threshold.", {
    x: 0.8, y: 2.2, w: 4.0, h: 2.5, fontSize: 22, fontFace: FONT, color: COLORS.TEXT, bold: true
});

// ---------------------------------------------------------------------------
// SLIDE 7: FEATURE IMPORTANCE
// ---------------------------------------------------------------------------
let s7 = createBaseSlide("Feature Impact Dynamics", "Weighting Predictive Behavioral Attributes");
s7.addText("Contribution to Model Decision-Making (Random Forest Analysis):", { x: 0.8, y: 1.3, fontSize: 18, italic: true, fontFace: FONT });
s7.addChart(pptx.ChartType.bar, [
    { name: "Importance %", labels: ["Attendance", "Hours Studied", "Difficulty", "Age", "Sleep"], values: [0.385, 0.282, 0.111, 0.092, 0.051] }
], {
    x: 0.8, y: 1.8, w: 8.4, h: 3.5,
    showLegend: false, chartColors: [COLORS.ROYAL],
    valAxisMaxVal: 0.5, catAxisLabelFontFace: FONT
});

// ---------------------------------------------------------------------------
// SLIDE 8: TREES & FORESTS
// ---------------------------------------------------------------------------
let s8 = createBaseSlide("Algorithmic Basics", "Decision Trees and Random Forest Stabilization");
s8.addText([
    { text: "Decision Tree: Established rule-based logic with Depth-10 pruning.", options: { bullet: true } },
    { text: "Random Forest: Implemented 300 Boostrapped Trees to minimize bias.", options: { bullet: true } },
    { text: "Mechanism: Parallel processing of independent samples to reduce variance.", options: { bullet: true } },
    { text: "Benchmark: Stability across large-scale training (RMSE ~8.90).", options: { bullet: true } }
], { x: 0.8, y: 1.6, w: 8.4, h: 3.5, fontSize: 24, fontFace: FONT, color: COLORS.TEXT, lineSpacing: 38 });

// ---------------------------------------------------------------------------
// SLIDE 9: CATBOOST SPECIFICS
// ---------------------------------------------------------------------------
let s9 = createBaseSlide("My Best Model: CatBoost", "Why I picked this tool for the final result");
s9.addText([
    { text: "Architecture: Gradient Boosting with Ordered Statistics.", options: { bullet: true } },
    { text: "Parameters: Learning Rate 0.05 | Depth 8 | Iterations 1000.", options: { bullet: true } },
    { text: "Native Power: Processes student metadata natively without sparse overhead.", options: { bullet: true } },
    { text: "Integrity: RMSE 8.7738 (Champion Model in individual metrics).", options: { bullet: true } }
], { x: 0.8, y: 1.6, w: 8.4, h: 3.5, fontSize: 24, fontFace: FONT, color: COLORS.TEXT, lineSpacing: 38 });

// ---------------------------------------------------------------------------
// SLIDE 10: DEEP LEARNING (MLP)
// ---------------------------------------------------------------------------
let s10 = createBaseSlide("Neural Perspectives: MLP", "Deep Multi-Layer Perceptron Topology");
for (let i = 0; i < 3; i++) s10.addShape(pptx.ShapeType.ellipse, { x: 1.2, y: 1.8 + (i * 1.1), w: 0.6, h: 0.6, fill: { color: COLORS.NAVY } });
for (let j = 0; j < 4; j++) s10.addShape(pptx.ShapeType.ellipse, { x: 4.7, y: 1.3 + (j * 1.1), w: 0.6, h: 0.6, fill: { color: COLORS.GOLD } });
for (let k = 0; k < 2; k++) s10.addShape(pptx.ShapeType.ellipse, { x: 8.2, y: 2.3 + (k * 1.1), w: 0.6, h: 0.6, fill: { color: COLORS.NAVY } });

// Connection Lines
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
        s10.addShape(pptx.ShapeType.line, { x: 1.8, y: 2.1 + (i * 1.1), w: 2.9, h: (j - i - 0.5) * 1.1, line: { color: "#DDDDDD", width: 1 } });
    }
}
for (let j = 0; j < 4; j++) {
    for (let k = 0; k < 2; k++) {
        s10.addShape(pptx.ShapeType.line, { x: 5.3, y: 1.6 + (j * 1.1), w: 2.9, h: (k - j + 1.1) * 1.1, line: { color: "#DDDDDD", width: 1 } });
    }
}

s10.addText("Layout: 128 x 64 Stacking | ReLU Activation | Adam Optimization", {
    x: 0, y: 4.8, w: 10, align: "center", fontSize: 20, bold: true, fontFace: FONT, color: COLORS.ROYAL
});

// ---------------------------------------------------------------------------
// SLIDE 11: BENCHMARK MATRIX
// ---------------------------------------------------------------------------
let s11 = createBaseSlide("Final Model Ranking", "Scores for each model (Lower error is better)");
s11.addTable([
    [{ text: "ALGORITHM", options: { bold: true, fill: COLORS.NAVY, color: COLORS.WHITE } }, { text: "ERROR SCORE", options: { bold: true, fill: COLORS.NAVY, color: COLORS.WHITE } }, { text: "RESULT", options: { bold: true, fill: COLORS.NAVY, color: COLORS.WHITE } }],
    [{ text: "● CatBoost (Main Model)", options: { color: "2ecc71", bold: true } }, "8.7738", "Most Accurate"],
    [{ text: "▲ Neural Network", options: { color: "f39c12", bold: true } }, "8.8905", "Finds Deep Patterns"],
    [{ text: "■ Random Forest", options: { color: "3498db", bold: true } }, "8.9089", "Very Reliable"],
    [{ text: "○ Decision Tree", options: { color: "e74c3c", bold: true } }, "9.3600", "Baseline"]
], { x: 1.0, y: 1.8, w: 8.0, fontSize: 22, fontFace: FONT, border: { pt: 0.5, color: "#CCCCCC" }, rowH: 0.65 });

// ---------------------------------------------------------------------------
// SLIDE 12: HYBRID ENSEMBLE
// ---------------------------------------------------------------------------
let s12 = createBaseSlide("The Final Smart Model", "Combining best models for the safest prediction");

// Ensemble Visual Diagram
s12.addShape(pptx.ShapeType.ellipse, { x: 0.5, y: 1.5, w: 1.8, h: 1.0, fill: { color: "F8F8F8" }, line: { color: COLORS.GOLD, width: 2 } });
s12.addText("CatBoost", { x: 0.5, y: 1.5, w: 1.8, h: 1.0, align: "center", fontSize: 18, fontFace: FONT });

s12.addShape(pptx.ShapeType.ellipse, { x: 0.5, y: 2.8, w: 1.8, h: 1.0, fill: { color: "F8F8F8" }, line: { color: COLORS.GOLD, width: 2 } });
s12.addText("Neural Net", { x: 0.5, y: 2.8, w: 1.8, h: 1.0, align: "center", fontSize: 18, fontFace: FONT });

s12.addShape(pptx.ShapeType.ellipse, { x: 0.5, y: 4.1, w: 1.8, h: 1.0, fill: { color: "F8F8F8" }, line: { color: COLORS.GOLD, width: 2 } });
s12.addText("Random Forest", { x: 0.5, y: 4.1, w: 1.8, h: 1.0, align: "center", fontSize: 18, fontFace: FONT });

// Arrows
s12.addShape(pptx.ShapeType.rightArrow, { x: 2.5, y: 1.8, w: 1.0, h: 0.4, fill: { color: COLORS.NAVY } });
s12.addShape(pptx.ShapeType.rightArrow, { x: 2.5, y: 3.1, w: 1.0, h: 0.4, fill: { color: COLORS.NAVY } });
s12.addShape(pptx.ShapeType.rightArrow, { x: 2.5, y: 4.4, w: 1.0, h: 0.4, fill: { color: COLORS.NAVY } });

// Main Bubble
s12.addShape(pptx.ShapeType.rect, { x: 3.8, y: 2.3, w: 5.5, h: 2.0, fill: { color: "FDF5E6" }, line: { color: COLORS.NAVY, width: 3 }, round: true });
s12.addText("WEIGHTED ENSEMBLE SCORE\n(33.7% CB + 33.2% NN + 33.1% RF)", {
    x: 4.0, y: 2.5, w: 5.1, h: 1.6, fontSize: 24, bold: true, align: "center", fontFace: FONT, color: COLORS.NAVY
});

s12.addText("Why? Mixing models prevents one model from being too biased.", {
    x: 4.0, y: 4.5, w: 5.5, fontSize: 18, italic: true, align: "center", fontFace: FONT
});

// ---------------------------------------------------------------------------
// SLIDE 13: THE ADVISOR INTERFACE
// ---------------------------------------------------------------------------
let s13 = createBaseSlide("The Student Advisor App", "How the final tool works and looks");
s13.addText([
    { text: "Engine: Python Flask Backend with persistence of all 3 Models.", options: { bullet: true } },
    { text: "Interface: Real-time score generation based on 11 input attributes.", options: { bullet: true } },
    { text: "Feature: Displays individual model confidence and final blend result.", options: { bullet: true } },
    { text: "Scale: Low-latency inference (<0.05s) ready for production load.", options: { bullet: true } }
], { x: 0.8, y: 1.6, w: 6.0, h: 3.5, fontSize: 22, fontFace: FONT, color: COLORS.TEXT, lineSpacing: 38 });

// Technology Icons
const techs = ["PYTHON", "FLASK", "CATBOOST"];
techs.forEach((t, i) => {
    let yPos = 1.6 + (i * 0.9);
    s13.addShape(pptx.ShapeType.rect, { x: 7.2, y: yPos, w: 2.1, h: 0.6, fill: { color: COLORS.NAVY }, round: true });
    s13.addText(t, { x: 7.2, y: yPos, w: 2.1, h: 0.6, fontSize: 16, bold: true, color: COLORS.WHITE, align: "center", fontFace: FONT });
});

// App UI Mockup Visual
s13.addShape(pptx.ShapeType.rect, { x: 7.2, y: 3.0, w: 2.1, h: 2.4, fill: { color: COLORS.GRAY }, line: { color: COLORS.NAVY, width: 2 }, round: true });
s13.addShape(pptx.ShapeType.rect, { x: 7.3, y: 3.1, w: 1.9, h: 0.3, fill: { color: COLORS.NAVY } });
s13.addText("ADVISOR UI", { x: 7.3, y: 3.1, w: 1.9, h: 0.3, fontSize: 10, bold: true, color: COLORS.WHITE, align: "center", fontFace: FONT });
s13.addText("Input Data...", { x: 7.3, y: 3.5, w: 1.9, h: 0.3, fontSize: 8, color: COLORS.TEXT, fontFace: FONT });
s13.addShape(pptx.ShapeType.rect, { x: 7.3, y: 4.5, w: 1.9, h: 0.4, fill: { color: COLORS.GOLD }, round: true });
s13.addText("PREDICT SCORE", { x: 7.3, y: 4.5, w: 1.9, h: 0.4, fontSize: 9, bold: true, color: COLORS.NAVY, align: "center", fontFace: FONT });
s13.addText("Result: 85%", { x: 7.3, y: 5.0, w: 1.9, h: 0.3, fontSize: 12, bold: true, color: COLORS.NAVY, align: "center", fontFace: FONT });

// ---------------------------------------------------------------------------
// SLIDE 14: VALIDATION & OVERFITTING
// ---------------------------------------------------------------------------
let s14 = createBaseSlide("Double-Checking Results", "Making sure the AI works well on new data");
s14.addText([
    { text: "5-Step Check: We tested the model 5 times on different data parts.", options: { bullet: true } },
    { text: "Stopping Early: We stopped training at the right time to avoid memorizing.", options: { bullet: true } },
    { text: "Safety Rules: Used special settings to keep the model reliable.", options: { bullet: true } },
    { text: "Result: The model is very stable and doesn't just 'guess'.", options: { bullet: true } }
], { x: 0.8, y: 1.6, w: 8.4, h: 3.5, fontSize: 24, fontFace: FONT, color: COLORS.TEXT, lineSpacing: 40 });

// ---------------------------------------------------------------------------
// SLIDE 15: DEFENSIVE AI & SAFETY
// ---------------------------------------------------------------------------
let s15 = createBaseSlide("Reliable and Safe AI", "Smart ways we prevent prediction errors");
s15.addText([
    { text: "Handling New Info: If the app sees something new, it uses the most common choice.", options: { bullet: true } },
    { text: "Logical Scores: Scores are always kept between 0 and 100.", options: { bullet: true } },
    { text: "Smart Matching: Automatically checks inputs to prevent errors.", options: { bullet: true } },
    { text: "Real-Time: The prediction is super fast (less than 0.05 seconds).", options: { bullet: true } }
], { x: 0.8, y: 1.6, w: 8.4, h: 3.5, fontSize: 24, fontFace: FONT, color: COLORS.TEXT, lineSpacing: 38 });

// ---------------------------------------------------------------------------
// SLIDE 16: FUTURE VISION & SCALING
// ---------------------------------------------------------------------------
let s16 = createBaseSlide("Where I will take this next", "My ideas for improving the project later");

const plans = [
    { area: "Expansion", desc: "Build a mobile app (iOS/Android) for students" },
    { area: "Fairness", desc: "Check to make sure the AI is fair to all students" },
    { area: "Better AI", desc: "Find even better model settings automatically" },
    { area: "Stability", desc: "Monitor data changes and update the model regularly" }
];

plans.forEach((p, i) => {
    let y = 1.6 + (i * 0.9);
    // Bullet Shape
    s16.addShape(pptx.ShapeType.diamond, { x: 0.8, y: y + 0.1, w: 0.4, h: 0.4, fill: { color: COLORS.GOLD } });
    // Text Label
    s16.addText(`${p.area}:`, { x: 1.3, y: y, w: 2.0, h: 0.6, fontSize: 22, bold: true, fontFace: FONT, color: COLORS.NAVY });
    // Description
    s16.addText(p.desc, { x: 3.3, y: y, w: 6.0, h: 0.6, fontSize: 20, fontFace: FONT, color: COLORS.TEXT });
});

// ---------------------------------------------------------------------------
// SLIDE 18: KAGGLE EVIDENCE
// ---------------------------------------------------------------------------
let s18 = createBaseSlide("Development Evidence", "Training Progress on Kaggle Platform");
try {
    s18.addImage({ path: path.join(__dirname, "image.png"), x: 0.5, y: 1.2, w: 9.0, h: 4.0 });
} catch (e) {
    s18.addText("Kaggle Screenshot would go here.", { x: 0.5, y: 2.5, fontSize: 24 });
}
s18.addText("Verification: Models were trained in an isolated environment with consistent random seeds.", {
    x: 0.5, y: 5.1, w: 9.0, fontSize: 16, italic: true, align: "center", fontFace: FONT, color: COLORS.ROYAL
});

// ---------------------------------------------------------------------------
// SLIDE 17: CONCLUSION & THANK YOU
// ---------------------------------------------------------------------------
let s17 = pptx.addSlide();
try {
    s17.addImage({ path: path.join(__dirname, "bg_final.png"), x: 0, y: 0, w: 10, h: 5.625 });
} catch (e) { }
s17.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 5.625, fill: { color: "FFFFFF", transparency: 15 } });
s17.addText("PROJECT CLOSING", {
    x: 0, y: 1.2, w: 10, h: 0.8, fontSize: 44, bold: true, color: COLORS.NAVY, align: "center", fontFace: FONT
});
s17.addText("I'm proud to have built a tool that helps students succeed with over 91% accuracy. This journey taught me a lot about real-world AI.", {
    x: 1.0, y: 2.2, w: 8.0, h: 1.5, fontSize: 26, italic: true, align: "center", fontFace: FONT, color: COLORS.ROYAL
});
s17.addText("THANK YOU | QUESTIONS?", {
    x: 0, y: 3.8, w: 10, h: 0.5, fontSize: 32, bold: true, color: COLORS.GOLD, align: "center", fontFace: FONT
});
s17.addText("Kaggle Notebook: https://www.kaggle.com/code/sangeethasanthi/predicting-student-test-scores?scriptVersionId=293818555", {
    x: 0, y: 4.6, w: 10, h: 0.4, fontSize: 14, color: COLORS.ROYAL, align: "center", fontFace: FONT, underline: true
});

// ---------------------------------------------------------------------------
// SLIDE 19: MY EXPERIENCE
// ---------------------------------------------------------------------------
let s19 = createBaseSlide("Lessons I Learned", "Reflecting on my project journey");
s19.addText([
    { text: "1. Data Scale: Handling 900,000 rows taught me how important efficient tools are.", options: { bullet: true } },
    { text: "2. Model Variety: Mixing different AI 'brains' gave me much more stable results.", options: { bullet: true } },
    { text: "3. User Impact: Building this showed me how AI can actually help students in the real world.", options: { bullet: true } },
    { text: "4. Future: I want to keep learning and make the app even more accessible.", options: { bullet: true } }
], { x: 0.8, y: 1.6, w: 8.4, h: 3.5, fontSize: 24, fontFace: FONT, color: COLORS.TEXT, lineSpacing: 38 });

// SAVE PRESENTATION
const outPath = path.join("d:", "BIT", "2nd semi", "assign", "ML", "ML", "CI", "viva", "Project_Viva_PLATINUM_Final.pptx");
pptx.writeFile({ fileName: outPath }).then(fileName => {
    console.log(`PLATINUM PRESENTATION GENERATED: ${fileName}`);
});
