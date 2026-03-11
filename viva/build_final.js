const pptxgen = require('pptxgenjs');
const fs = require('fs');

const pptx = new pptxgen();

pptx.layout = 'LAYOUT_WIDE';
pptx.title = 'Predicting Student Test Scores - Project Analysis';
pptx.author = 'Data Science Team';

// Theme Colors
const navy = '002147';
const teal = '008080';
const grey = 'F1F1F1';

function addSlide(title, points) {
    let slide = pptx.addSlide();
    slide.background = { color: 'FFFFFF' };

    // Header Background
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: '100%', h: 0.8, fill: { color: navy } });

    // Title
    slide.addText(title.toUpperCase(), {
        x: 0.5, y: 0.2, w: '90%', h: 0.5,
        fontSize: 32, bold: true, fontFace: 'Times New Roman', color: 'FFFFFF',
        align: 'left', valign: 'middle'
    });

    // Body Text - Enforce 4-5 high impact points
    slide.addText(
        points.map(p => "• " + p).join('\n\n'),
        {
            x: 0.8, y: 1.2, w: '85%', h: 5.5,
            fontSize: 28, fontFace: 'Times New Roman', color: '363636',
            align: 'left', valign: 'top', lineSpacing: 35
        }
    );

    // Accent line
    slide.addShape(pptx.ShapeType.rect, { x: 0.5, y: 0.9, w: 2.0, h: 0.05, fill: { color: teal } });

    // Footer
    slide.addText('Page ' + (pptx.slides.length), { x: '90%', y: '95%', fontSize: 12, color: '888888', fontFace: 'Times New Roman' });
}

// Title Slide
let titleSlide = pptx.addSlide();
titleSlide.background = { color: navy };
titleSlide.addText("PREDICTING STUDENT TEST SCORES", {
    x: 1, y: 2.5, w: '80%', h: 1.5,
    fontSize: 44, bold: true, fontFace: 'Times New Roman', color: 'FFFFFF', align: 'center'
});
titleSlide.addText("A Machine Learning Approach to Academic Performance Modeling", {
    x: 1, y: 4.0, w: '80%', h: 1.0,
    fontSize: 24, fontFace: 'Times New Roman', color: teal, align: 'center'
});

// Slides based on Notebook Data
addSlide("Project Overview", [
    "Predictive performance modeling for student exam scores",
    "Goal: Identify key drivers of academic success",
    "Dataset: 630,000+ student records for training",
    "Evaluation Metric: Root Mean Squared Error (RMSE)"
]);

addSlide("Data Characteristics", [
    "Features include: Study hours, Attendance, Sleep",
    "Categorical data: School type, Peer influence, Learning disabilities",
    "High-volume data requiring robust preprocessing",
    "Target variable: Continuous Exam Score (0-100)"
]);

addSlide("Preprocessing Strategy", [
    "Label Encoding for high-cardinality categorical features",
    "Z-score normalization and scaling for Neural Network",
    "Handling outliers to improve model generalizability",
    "Strategic 80/20 train-test split for validation"
]);

addSlide("Learning Algorithms", [
    "Decision Trees: Baseline for interpretability",
    "Random Forest: Robust ensemble bagging approach",
    "CatBoost: High-performance gradient boosting",
    "Neural Networks: Capturing complex non-linear patterns"
]);

addSlide("Advanced Methodology", [
    "5-Fold Cross-Validation for stability and reliability",
    "Weighted Averaging Ensemble of top-performing models",
    "Hyperparameter tuning to minimize overfitting",
    "Feature importance analysis for explainability"
]);

// Performance Visualization Slide
let evalSlide = pptx.addSlide();
evalSlide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: '100%', h: 0.8, fill: { color: navy } });
evalSlide.addText("MODEL PERFORMANCE COMPARISON", {
    x: 0.5, y: 0.2, w: '90%', h: 0.5,
    fontSize: 32, bold: true, fontFace: 'Times New Roman', color: 'FFFFFF', align: 'left'
});

const dataChartArea = [
    {
        name: "RMSE Scores",
        labels: ["Decision Tree", "Random Forest", "Neural Network", "CatBoost"],
        values: [9.3600, 8.9089, 8.8905, 8.7738]
    }
];

evalSlide.addChart(pptx.ChartType.bar, dataChartArea, {
    x: 0.5, y: 1.5, w: '90%', h: 4.5,
    showValue: true,
    valueFontSize: 16,
    valueColor: '363636',
    barGapWidthPct: 40,
    chartColors: ['e74c3c', '3498db', 'f39c12', '2ecc71']
});

evalSlide.addText("CatBoost achieved the lowest RMSE (8.77), indicating superior generalization on unseen data.", {
    x: 0.5, y: 6.2, w: '90%', h: 0.5, fontSize: 20, fontFace: 'Times New Roman', italic: true, color: navy, align: 'center'
});

// Final Ensemble Details
addSlide("Final Model Ensemble", [
    "Weighted Combination of RF, CatBoost, and NN",
    "CatBoost Weight: 0.337 (Highest impact)",
    "Neural Network Weight: 0.332",
    "Random Forest Weight: 0.331"
]);

addSlide("Key Findings", [
    "Study time and attendance are the primary predictors",
    "Teacher quality shows significant correlation with scores",
    "Parental involvement has a measurable impact",
    "Peer social influence score acts as a subtle modifier"
]);

addSlide("Conclusion & Impact", [
    "Developed a highly accurate prediction framework",
    "Validated via robust cross-validation metrics",
    "Ensemble approach significantly reduced final error",
    "Model provides actionable intelligence for educators"
]);

// Save
const outPath = 'd:/BIT/2nd semi/assign/ML/ML/CI/viva/Project_Viva_Final.pptx';
pptx.writeFile({ fileName: outPath })
    .then(fileName => console.log(`SUCCESS: Saved to ${fileName}`))
    .catch(err => console.error(`ERROR: ${err}`));
