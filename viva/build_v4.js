const pptxgen = require("pptxgenjs");

// ═══════════════════════════════════════════════════════════
//  ACADEMIC PROFESSIONAL THEME
//  Sophisticated palette: Deep Navy, Warm Teal, Slate Grey
//  Typography: Times New Roman (primary), Arial (data)
//  Consistent spacing, refined shadows, elegant accents
// ═══════════════════════════════════════════════════════════

const THEME = {
    // Core colors
    primary: {
        navy: "#0B2A4A",      // Deep, sophisticated navy
        teal: "#1E7A7A",      // Muted, professional teal  
        accent: "#C14A4A"      // Warm accent for highlights
    },
    // Backgrounds
    background: {
        light: "#FFFFFF",      // Clean white
        dark: "#0A1A2A",       // Rich dark blue
        card: "#F8FAFC",       // Soft off-white for cards
        footer: "#EFF3F8"      // Light grey for footers
    },
    // Text colors
    text: {
        primary: "#1E2A3A",     // Dark grey-blue for readability
        secondary: "#4A5A6A",   // Muted for less emphasis
        light: "#FFFFFF",       // White on dark
        muted: "#6B7A8A"        // For captions and metadata
    },
    // Borders and accents
    border: {
        light: "#D9E2E8",       // Subtle borders
        medium: "#B4C4D0",      // Medium borders
        accent: "#1E7A7A"       // Teal accents
    }
};

const FONT = {
    primary: "Times New Roman",
    data: "Arial",              // For numbers and code
    code: "Courier New"
};

// Dimensions
const W = 10;        // slide width (inches)
const H = 5.625;     // slide height (inches)

// Font sizes - optimized for readability
const FS = {
    title: 48,        // Main title
    heading: 36,      // Section headers
    subheading: 28,   // Card headers
    body: 22,         // Body text
    small: 18,        // Captions
    footnote: 14      // Footnotes
};

// Line heights
const LH = {
    title: 1.2,
    heading: 1.1,
    body: 1.3,
    compact: 1.1
};

// ───────────────────────────────────────────────────────────
//  STYLISH HELPER FUNCTIONS
// ───────────────────────────────────────────────────────────

/**
 * Adds a stylish gradient header bar
 */
function addHeader(slide, title, subtitle = null) {
    // Navy header bar with subtle gradient effect (simulated with layered shapes)
    slide.addShape("rect", {
        x: 0, y: 0, w: W, h: 1.1,
        fill: { color: THEME.primary.navy },
        line: { color: THEME.primary.navy }
    });
    
    // Teal accent line
    slide.addShape("rect", {
        x: 0, y: 1.1, w: W, h: 0.03,
        fill: { color: THEME.primary.teal },
        line: { color: THEME.primary.teal }
    });
    
    // Title
    slide.addText(title, {
        x: 0.5, y: 0.25, w: 7.0, h: 0.6,
        fontFace: FONT.primary, fontSize: FS.heading, bold: true,
        color: THEME.text.light
    });
    
    // Subtitle/date if provided
    if (subtitle) {
        slide.addText(subtitle, {
            x: 7.5, y: 0.3, w: 2.0, h: 0.5,
            fontFace: FONT.primary, fontSize: FS.small,
            color: "#A0B8D0", align: "right"
        });
    }
}

/**
 * Adds an elegant card with subtle depth
 */
function addElegantCard(slide, x, y, w, h, title = null, titleColor = null) {
    // Card background
    slide.addShape("rect", {
        x, y, w, h,
        fill: { color: THEME.background.card },
        line: { color: THEME.border.light, width: 1 },
        shadow: { type: "outer", blur: 3, offset: 1, angle: 45, color: "#000000", opacity: 0.05 }
    });
    
    // Title bar if provided
    if (title) {
        const barColor = titleColor || THEME.primary.teal;
        slide.addShape("rect", {
            x, y, w, h: 0.6,
            fill: { color: barColor },
            line: { color: barColor }
        });
        slide.addText(title, {
            x: x + 0.2, y, w: w - 0.4, h: 0.6,
            fontFace: FONT.primary, fontSize: FS.subheading, bold: true,
            color: THEME.text.light, valign: "middle"
        });
    }
    
    return { bodyY: y + (title ? 0.7 : 0.2) };
}

/**
 * Adds a stylish bullet point
 */
function addStylishBullet(slide, x, y, w, text, level = 0, color = THEME.text.primary) {
    const indent = level * 0.3;
    const bulletX = x + indent;
    const textX = bulletX + 0.25;
    
    // Teal bullet
    slide.addText("●", {
        x: bulletX, y, w: 0.2, h: 0.35,
        fontFace: FONT.primary, fontSize: 16,
        color: THEME.primary.teal, align: "center", valign: "middle"
    });
    
    // Text
    slide.addText(text, {
        x: textX, y, w: w - (textX - x), h: 0.35,
        fontFace: FONT.primary, fontSize: FS.body,
        color: color, valign: "middle"
    });
}

/**
 * Adds a professional footer
 */
function addFooter(slide, text, pageNum = null) {
    // Footer line
    slide.addShape("rect", {
        x: 0.5, y: 5.25, w: 9.0, h: 0.02,
        fill: { color: THEME.border.light },
        line: { color: THEME.border.light }
    });
    
    // Footer text
    slide.addText(text, {
        x: 0.5, y: 5.28, w: 8.0, h: 0.25,
        fontFace: FONT.primary, fontSize: FS.footnote,
        color: THEME.text.muted, valign: "middle"
    });
    
    // Page number
    if (pageNum) {
        slide.addText(pageNum, {
            x: 9.0, y: 5.28, w: 0.8, h: 0.25,
            fontFace: FONT.primary, fontSize: FS.footnote,
            color: THEME.text.muted, align: "right", valign: "middle"
        });
    }
}

/**
 * Adds a data chip/badge
 */
function addChip(slide, x, y, w, text, color = THEME.primary.teal) {
    // Rounded rectangle (simulated with standard rect for compatibility)
    slide.addShape("rect", {
        x, y, w, h: 0.35,
        fill: { color },
        line: { color },
        shadow: { type: "outer", blur: 2, offset: 1, angle: 45, color: "#000000", opacity: 0.1 }
    });
    
    slide.addText(text, {
        x, y, w, h: 0.35,
        fontFace: FONT.primary, fontSize: FS.small, bold: true,
        color: THEME.text.light, align: "center", valign: "middle"
    });
}

// ═══════════════════════════════════════════════════════════
//  PRESENTATION BUILD
// ═══════════════════════════════════════════════════════════

async function buildPresentation() {
    const pres = new pptxgen();
    pres.layout = "LAYOUT_16x9";
    pres.title = "Student Exam Score Prediction System";
    pres.author = "Sangeetha Santhiralingam";
    pres.company = "Computational Intelligence";
    pres.subject = "Final VIVA Presentation";
    pres.revision = "v1.0";

    // ─────────────────────────────────────────────────────
    // SLIDE 1: TITLE SLIDE (Elegant Dark)
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.dark };
        
        // Geometric accent
        slide.addShape("rect", { x: 0, y: 0, w: 0.8, h: H, fill: { color: THEME.primary.teal } });
        slide.addShape("rect", { x: 0.2, y: 0, w: 0.4, h: H, fill: { color: "#0D3D3D" } });
        
        // Main title
        slide.addText("Student Exam Score", {
            x: 1.2, y: 1.5, w: 8.0, h: 1.2,
            fontFace: FONT.primary, fontSize: FS.title, bold: true,
            color: THEME.text.light
        });
        
        slide.addText("Prediction System", {
            x: 1.2, y: 2.5, w: 8.0, h: 1.2,
            fontFace: FONT.primary, fontSize: FS.title, bold: true,
            color: THEME.primary.teal
        });
        
        // Subtitle
        slide.addText("Ensemble Machine Learning with Flask Deployment", {
            x: 1.2, y: 3.8, w: 8.0, h: 0.5,
            fontFace: FONT.primary, fontSize: FS.subheading,
            color: "#A0B8D0"
        });
        
        // Author details
        slide.addText("Sangeetha Santhiralingam  |  ST20343610", {
            x: 1.2, y: 4.5, w: 8.0, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.body,
            color: "#D0E0F0"
        });
        
        slide.addText("Computational Intelligence  |  Final VIVA  |  2024", {
            x: 1.2, y: 4.9, w: 8.0, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.body,
            color: "#B0C8E0"
        });
        
        // Decorative line
        slide.addShape("rect", {
            x: 1.2, y: 5.3, w: 3.0, h: 0.02,
            fill: { color: THEME.primary.teal },
            line: { color: THEME.primary.teal }
        });
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 2: PROBLEM & DATASET
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Problem Statement & Dataset", "2/12");
        
        // Problem statement card
        const card1 = addElegantCard(slide, 0.5, 1.3, 9.0, 1.4, "Research Question");
        
        slide.addText("How accurately can we predict student exam scores using behavioural,", {
            x: 0.8, y: 2.1, w: 8.4, h: 0.35,
            fontFace: FONT.primary, fontSize: FS.body,
            color: THEME.text.primary
        });
        
        slide.addText("demographic, and academic features through ensemble learning?", {
            x: 0.8, y: 2.45, w: 8.4, h: 0.35,
            fontFace: FONT.primary, fontSize: FS.body, bold: true,
            color: THEME.primary.navy
        });
        
        // Dataset card
        const card2 = addElegantCard(slide, 0.5, 2.9, 4.3, 2.0, "Dataset Overview");
        
        slide.addText("Source", {
            x: 0.8, y: 3.7, w: 1.2, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small, bold: true,
            color: THEME.primary.teal
        });
        slide.addText("Kaggle Playground Series S6E1", {
            x: 2.1, y: 3.7, w: 2.4, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small,
            color: THEME.text.primary
        });
        
        slide.addText("Target", {
            x: 0.8, y: 4.0, w: 1.2, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small, bold: true,
            color: THEME.primary.teal
        });
        slide.addText("exam_score (0-100, continuous)", {
            x: 2.1, y: 4.0, w: 2.4, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small,
            color: THEME.text.primary
        });
        
        slide.addText("Samples", {
            x: 0.8, y: 4.3, w: 1.2, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small, bold: true,
            color: THEME.primary.teal
        });
        slide.addText("16,000 student records", {
            x: 2.1, y: 4.3, w: 2.4, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small,
            color: THEME.text.primary
        });
        
        // Features card
        const card3 = addElegantCard(slide, 5.2, 2.9, 4.3, 2.0, "Feature Set");
        
        slide.addText("Numerical (4)", {
            x: 5.5, y: 3.7, w: 1.8, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small, bold: true,
            color: THEME.primary.navy
        });
        slide.addText("age · study_hours · class_attendance · sleep_hours", {
            x: 5.5, y: 4.0, w: 3.8, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.footnote,
            color: THEME.text.secondary
        });
        
        slide.addText("Categorical (7)", {
            x: 5.5, y: 4.3, w: 1.8, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small, bold: true,
            color: THEME.primary.navy
        });
        slide.addText("gender · course · internet_access · sleep_quality", {
            x: 5.5, y: 4.6, w: 3.8, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.footnote,
            color: THEME.text.secondary
        });
        slide.addText("study_method · facility_rating · exam_difficulty", {
            x: 5.5, y: 4.9, w: 3.8, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.footnote,
            color: THEME.text.secondary
        });
        
        addFooter(slide, "Source: Kaggle Playground Series S6E1 (2024) · Supervised Regression Task", "2/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 3: METHODOLOGY PIPELINE
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Methodology Pipeline", "3/12");
        
        // Pipeline steps
        const steps = [
            { label: "Data\nPreparation", icon: "📊", y: 1.8 },
            { label: "Feature\nEngineering", icon: "⚙️", y: 1.8 },
            { label: "Model\nTraining", icon: "🤖", y: 1.8 },
            { label: "Ensemble\nCreation", icon: "🔄", y: 1.8 },
            { label: "Deployment", icon: "🚀", y: 1.8 }
        ];
        
        const stepWidth = 1.6;
        const startX = (W - (steps.length * stepWidth)) / 2;
        
        steps.forEach((step, i) => {
            const x = startX + i * stepWidth;
            
            // Step circle
            slide.addShape("rect", {
                x: x + 0.3, y: step.y, w: 1.0, h: 1.0,
                fill: { color: THEME.primary.navy },
                line: { color: THEME.primary.navy },
                shadow: { type: "outer", blur: 3, offset: 1, angle: 45, color: "#000000", opacity: 0.1 }
            });
            
            slide.addText(step.icon, {
                x: x + 0.3, y: step.y + 0.15, w: 1.0, h: 0.5,
                fontSize: 24, align: "center", valign: "middle"
            });
            
            slide.addText(step.label, {
                x: x, y: step.y + 1.1, w: 1.6, h: 0.6,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary, align: "center"
            });
            
            // Arrow
            if (i < steps.length - 1) {
                slide.addText("→", {
                    x: x + 1.5, y: step.y + 0.4, w: 0.3, h: 0.3,
                    fontFace: FONT.primary, fontSize: 20,
                    color: THEME.primary.teal, bold: true
                });
            }
        });
        
        // Preprocessing details card
        const card = addElegantCard(slide, 0.5, 3.2, 9.0, 1.8, "Preprocessing Steps");
        
        const steps_detail = [
            "Label Encoding: 7 categorical variables → numerical",
            "Feature Scaling: StandardScaler (Neural Network only)",
            "Train/Test Split: 80/20 with stratification",
            "5-Fold Cross-Validation for robust evaluation"
        ];
        
        steps_detail.forEach((detail, i) => {
            slide.addText("•", {
                x: 0.8, y: 4.0 + i * 0.35, w: 0.2, h: 0.3,
                fontFace: FONT.primary, fontSize: 16,
                color: THEME.primary.teal, bold: true
            });
            slide.addText(detail, {
                x: 1.1, y: 4.0 + i * 0.35, w: 8.0, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary
            });
        });
        
        addFooter(slide, "All preprocessing steps saved as serialised artefacts for inference", "3/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 4: MODEL ARCHITECTURE
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Model Architecture", "4/12");
        
        // Models grid
        const models = [
            { name: "Decision Tree", type: "Baseline", rmse: "9.36", color: "#6B7A8D", x: 0.5, y: 1.5 },
            { name: "Random Forest", type: "Bagging", rmse: "8.91", color: "#2C5F9E", x: 3.5, y: 1.5 },
            { name: "CatBoost", type: "Gradient Boosting ★", rmse: "8.77", color: THEME.primary.teal, x: 0.5, y: 3.3 },
            { name: "Neural Network", type: "MLP", rmse: "8.89", color: "#6D41A1", x: 3.5, y: 3.3 }
        ];
        
        models.forEach(model => {
            // Model card
            slide.addShape("rect", {
                x: model.x, y: model.y, w: 2.8, h: 1.6,
                fill: { color: THEME.background.card },
                line: { color: THEME.border.light },
                shadow: { type: "outer", blur: 2, offset: 1, angle: 45, color: "#000000", opacity: 0.05 }
            });
            
            // Colored header strip
            slide.addShape("rect", {
                x: model.x, y: model.y, w: 2.8, h: 0.3,
                fill: { color: model.color },
                line: { color: model.color }
            });
            
            slide.addText(model.name, {
                x: model.x + 0.1, y: model.y + 0.35, w: 2.6, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.body, bold: true,
                color: THEME.text.primary
            });
            
            addChip(slide, model.x + 1.8, model.y + 0.4, 0.9, model.type, model.color);
            
            slide.addText(`RMSE: ${model.rmse}`, {
                x: model.x + 0.1, y: model.y + 0.7, w: 2.6, h: 0.3,
                fontFace: FONT.data, fontSize: FS.body,
                color: model.color, bold: true
            });
        });
        
        // Ensemble connection
        slide.addShape("rect", {
            x: 4.0, y: 2.5, w: 2.0, h: 0.8,
            fill: { color: THEME.primary.navy },
            line: { color: THEME.primary.navy },
            shadow: { type: "outer", blur: 3, offset: 1, angle: 45, color: "#000000", opacity: 0.1 }
        });
        
        slide.addText("WEIGHTED\nENSEMBLE", {
            x: 4.0, y: 2.55, w: 2.0, h: 0.7,
            fontFace: FONT.primary, fontSize: 16, bold: true,
            color: THEME.text.light, align: "center", valign: "middle"
        });
        
        addFooter(slide, "All models trained with 5-fold cross-validation · Ensemble weights based on inverse RMSE", "4/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 5: ENSEMBLE STRATEGY
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Ensemble Strategy", "5/12");
        
        // Formula card
        const formulaCard = addElegantCard(slide, 0.5, 1.4, 9.0, 1.4, "Inverse-RMSE Weighting");
        
        slide.addText("wᵢ = (1/RMSEᵢ) / Σⱼ(1/RMSEⱼ)", {
            x: 1.0, y: 2.2, w: 4.0, h: 0.5,
            fontFace: FONT.data, fontSize: 26, bold: true,
            color: THEME.primary.navy, align: "center"
        });
        
        slide.addText("Lower RMSE → Higher contribution to final prediction", {
            x: 5.5, y: 2.3, w: 3.5, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.small,
            color: THEME.text.secondary, italic: true
        });
        
        // Weights visualization
        const weights = [
            { model: "Random Forest", weight: 0.331, color: "#2C5F9E", x: 0.5 },
            { model: "CatBoost", weight: 0.337, color: THEME.primary.teal, x: 3.5 },
            { model: "MLP", weight: 0.332, color: "#6D41A1", x: 6.5 }
        ];
        
        weights.forEach(w => {
            // Weight circle
            slide.addShape("rect", {
                x: w.x + 1.0, y: 3.2, w: 1.0, h: 1.0,
                fill: { color: w.color },
                line: { color: w.color },
                shadow: { type: "outer", blur: 2, offset: 1, angle: 45, color: "#000000", opacity: 0.1 }
            });
            
            slide.addText(`${(w.weight * 100).toFixed(1)}%`, {
                x: w.x + 1.0, y: 3.4, w: 1.0, h: 0.6,
                fontFace: FONT.data, fontSize: 20, bold: true,
                color: THEME.text.light, align: "center"
            });
            
            slide.addText(w.model, {
                x: w.x + 0.8, y: 4.3, w: 1.4, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary, align: "center"
            });
        });
        
        // Ensemble output
        slide.addShape("rect", {
            x: 3.5, y: 4.8, w: 3.0, h: 0.6,
            fill: { color: THEME.primary.navy },
            line: { color: THEME.primary.navy }
        });
        
        slide.addText("Final Prediction = Σ(wᵢ × predᵢ)  [clipped 0-100]", {
            x: 3.5, y: 4.9, w: 3.0, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.small,
            color: THEME.text.light, align: "center"
        });
        
        addFooter(slide, "Near-equal weights reflect similar individual model performance", "5/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 6: PERFORMANCE METRICS
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Model Performance", "6/12");
        
        // Bar chart title
        slide.addText("5-Fold Cross-Validation RMSE", {
            x: 0.5, y: 1.4, w: 4.0, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.subheading, bold: true,
            color: THEME.primary.navy
        });
        
        // Manual bar chart for compatibility
        const bars = [
            { model: "Decision Tree", rmse: 9.36, color: "#6B7A8D" },
            { model: "Random Forest", rmse: 8.91, color: "#2C5F9E" },
            { model: "Neural Network", rmse: 8.89, color: "#6D41A1" },
            { model: "CatBoost ★", rmse: 8.77, color: THEME.primary.teal }
        ];
        
        const maxRMSE = 9.5;
        const barStartX = 0.5;
        const barWidth = 1.8;
        
        bars.forEach((bar, i) => {
            const y = 2.0 + i * 0.7;
            const barLength = (bar.rmse / maxRMSE) * 4.0;
            
            slide.addText(bar.model, {
                x: barStartX, y, w: 1.8, h: 0.35,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary, valign: "middle"
            });
            
            // Bar background
            slide.addShape("rect", {
                x: barStartX + 2.0, y: y + 0.05, w: 4.0, h: 0.25,
                fill: { color: "#E5ECF5" },
                line: { color: THEME.border.light }
            });
            
            // Actual bar
            slide.addShape("rect", {
                x: barStartX + 2.0, y: y + 0.05, w: barLength, h: 0.25,
                fill: { color: bar.color },
                line: { color: bar.color }
            });
            
            // RMSE value
            slide.addText(bar.rmse.toFixed(2), {
                x: barStartX + 6.2, y, w: 1.0, h: 0.35,
                fontFace: FONT.data, fontSize: FS.body, bold: true,
                color: bar.color, valign: "middle"
            });
        });
        
        // Best model highlight
        slide.addShape("rect", {
            x: 6.5, y: 1.8, w: 3.0, h: 2.2,
            fill: { color: THEME.background.card },
            line: { color: THEME.primary.teal, width: 2 },
            shadow: { type: "outer", blur: 3, offset: 1, angle: 45, color: "#000000", opacity: 0.1 }
        });
        
        slide.addText("BEST MODEL", {
            x: 6.5, y: 1.9, w: 3.0, h: 0.35,
            fontFace: FONT.primary, fontSize: FS.small, bold: true,
            color: THEME.primary.teal, align: "center"
        });
        
        slide.addText("CatBoost", {
            x: 6.5, y: 2.3, w: 3.0, h: 0.5,
            fontFace: FONT.primary, fontSize: 28, bold: true,
            color: THEME.primary.navy, align: "center"
        });
        
        slide.addText("8.77", {
            x: 6.5, y: 2.9, w: 3.0, h: 0.6,
            fontFace: FONT.data, fontSize: 36, bold: true,
            color: THEME.primary.teal, align: "center"
        });
        
        slide.addText("RMSE", {
            x: 6.5, y: 3.5, w: 3.0, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.footnote,
            color: THEME.text.muted, align: "center"
        });
        
        addFooter(slide, "Lower RMSE indicates better performance · CatBoost achieves best single-model score", "6/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 7: FEATURE IMPORTANCE
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Feature Importance Analysis", "7/12");
        
        // Title
        slide.addText("Top 5 Most Influential Features (Random Forest)", {
            x: 0.5, y: 1.4, w: 9.0, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.subheading,
            color: THEME.primary.navy
        });
        
        const features = [
            { name: "study_hours", importance: 32, color: THEME.primary.teal },
            { name: "class_attendance", importance: 27, color: "#2C5F9E" },
            { name: "exam_difficulty", importance: 18, color: "#C14A4A" },
            { name: "sleep_quality", importance: 13, color: "#B45309" },
            { name: "study_method", importance: 10, color: "#6B7A8D" }
        ];
        
        features.forEach((feat, i) => {
            const y = 2.0 + i * 0.6;
            const barLength = (feat.importance / 32) * 5.0;
            
            slide.addText(`${i+1}. ${feat.name}`, {
                x: 0.5, y, w: 2.5, h: 0.35,
                fontFace: FONT.primary, fontSize: FS.body,
                color: THEME.text.primary, valign: "middle"
            });
            
            // Bar background
            slide.addShape("rect", {
                x: 3.0, y: y + 0.07, w: 5.0, h: 0.2,
                fill: { color: "#E5ECF5" },
                line: { color: THEME.border.light }
            });
            
            // Importance bar
            slide.addShape("rect", {
                x: 3.0, y: y + 0.07, w: barLength, h: 0.2,
                fill: { color: feat.color },
                line: { color: feat.color }
            });
            
            // Percentage
            slide.addText(`${feat.importance}%`, {
                x: 8.2, y, w: 1.0, h: 0.35,
                fontFace: FONT.data, fontSize: FS.body, bold: true,
                color: feat.color, align: "right", valign: "middle"
            });
        });
        
        // Insight card
        const insightCard = addElegantCard(slide, 0.5, 5.0, 9.0, 0.8, "Key Insight");
        
        slide.addText("Behavioural factors (study hours, attendance) dominate over demographics in predicting exam scores", {
            x: 0.8, y: 5.6, w: 8.4, h: 0.35,
            fontFace: FONT.primary, fontSize: FS.body,
            color: THEME.primary.teal, bold: true, align: "center"
        });
        
        addFooter(slide, "Feature importance measured by mean decrease in impurity (Random Forest)", "7/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 8: DEPLOYMENT ARCHITECTURE
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Deployment Architecture", "8/12");
        
        // Training phase
        const trainCard = addElegantCard(slide, 0.5, 1.4, 2.8, 2.8, "Training");
        
        const trainSteps = [
            "Notebook training",
            "Model serialisation",
            "Cross-validation",
            "Artefact export"
        ];
        
        trainSteps.forEach((step, i) => {
            slide.addText("•", {
                x: 0.8, y: 2.2 + i * 0.45, w: 0.2, h: 0.3,
                color: THEME.primary.teal, bold: true
            });
            slide.addText(step, {
                x: 1.1, y: 2.2 + i * 0.45, w: 2.0, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary
            });
        });
        
        // Artefacts phase
        const artCard = addElegantCard(slide, 3.8, 1.4, 2.8, 2.8, "Artefacts");
        
        const artefacts = [
            "catboost_model.cbm",
            "random_forest.pkl",
            "neural_network.pkl",
            "scaler.pkl",
            "encoders.pkl",
            "weights.pkl"
        ];
        
        artefacts.forEach((art, i) => {
            slide.addText(art, {
                x: 4.1, y: 2.2 + i * 0.35, w: 2.5, h: 0.3,
                fontFace: FONT.code, fontSize: FS.footnote,
                color: THEME.text.secondary
            });
        });
        
        // Flask phase
        const flaskCard = addElegantCard(slide, 7.1, 1.4, 2.8, 2.8, "Flask API");
        
        const flaskSteps = [
            "Load artefacts",
            "/predict endpoint",
            "Preprocess input",
            "Ensemble prediction",
            "JSON response"
        ];
        
        flaskSteps.forEach((step, i) => {
            slide.addText("•", {
                x: 7.4, y: 2.2 + i * 0.4, w: 0.2, h: 0.3,
                color: THEME.primary.teal, bold: true
            });
            slide.addText(step, {
                x: 7.7, y: 2.2 + i * 0.4, w: 2.0, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.footnote,
                color: THEME.text.primary
            });
        });
        
        // Arrows
        slide.addText("→", { x: 3.4, y: 2.8, fontSize: 24, color: THEME.primary.teal });
        slide.addText("→", { x: 6.7, y: 2.8, fontSize: 24, color: THEME.primary.teal });
        
        addFooter(slide, "All artefacts serialised with joblib · Loaded once at application startup", "8/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 9: WEB INTERFACE
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Web Application Interface", "9/12");
        
        // Input form mockup
        const formCard = addElegantCard(slide, 0.5, 1.4, 4.3, 3.2, "Prediction Form");
        
        const fields = ["Age:", "Gender:", "Study Hours:", "Attendance %:", "Sleep Hours:"];
        fields.forEach((field, i) => {
            slide.addText(field, {
                x: 0.8, y: 2.2 + i * 0.5, w: 1.2, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary
            });
            
            // Input box
            slide.addShape("rect", {
                x: 2.0, y: 2.2 + i * 0.5, w: 2.5, h: 0.3,
                fill: { color: "FFFFFF" },
                line: { color: THEME.border.medium }
            });
        });
        
        // Predict button
        slide.addShape("rect", {
            x: 1.5, y: 4.2, w: 2.3, h: 0.5,
            fill: { color: THEME.primary.teal },
            line: { color: THEME.primary.teal },
            shadow: { type: "outer", blur: 2, offset: 1, angle: 45, color: "#000000", opacity: 0.1 }
        });
        
        slide.addText("PREDICT SCORE", {
            x: 1.5, y: 4.25, w: 2.3, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.small, bold: true,
            color: THEME.text.light, align: "center"
        });
        
        // Results mockup
        const resultCard = addElegantCard(slide, 5.2, 1.4, 4.3, 3.2, "Prediction Results");
        
        slide.addText("Predicted Score:", {
            x: 5.5, y: 2.2, w: 2.0, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small,
            color: THEME.text.secondary
        });
        
        slide.addText("78.4", {
            x: 7.8, y: 2.1, w: 1.5, h: 0.5,
            fontFace: FONT.data, fontSize: 32, bold: true,
            color: THEME.primary.teal, align: "right"
        });
        
        slide.addText("/100", {
            x: 7.8, y: 2.6, w: 1.5, h: 0.3,
            fontFace: FONT.primary, fontSize: FS.small,
            color: THEME.text.muted, align: "right"
        });
        
        const indivModels = [
            { name: "CatBoost", score: "78.1", color: THEME.primary.teal },
            { name: "RF", score: "78.8", color: "#2C5F9E" },
            { name: "MLP", score: "78.4", color: "#6D41A1" }
        ];
        
        indivModels.forEach((model, i) => {
            const x = 5.5 + i * 1.3;
            slide.addText(model.name, {
                x, y: 3.0, w: 1.2, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.footnote,
                color: THEME.text.primary, align: "center"
            });
            slide.addText(model.score, {
                x, y: 3.3, w: 1.2, h: 0.3,
                fontFace: FONT.data, fontSize: FS.body, bold: true,
                color: model.color, align: "center"
            });
        });
        
        addFooter(slide, "Flask + Jinja2 templates · Responsive design · Real-time predictions", "9/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 10: LIMITATIONS
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Limitations & Future Work", "10/12");
        
        // Current limitations
        const currentCard = addElegantCard(slide, 0.5, 1.4, 4.3, 3.0, "Current Limitations");
        
        const limitations = [
            "Internal validation only",
            "Label encoding risk",
            "Static model (no retraining)",
            "Fairness not assessed",
            "Limited feature scope"
        ];
        
        limitations.forEach((lim, i) => {
            slide.addText("⚠", {
                x: 0.8, y: 2.2 + i * 0.45, w: 0.3, h: 0.3,
                fontSize: 14, color: "#C14A4A"
            });
            slide.addText(lim, {
                x: 1.2, y: 2.2 + i * 0.45, w: 3.2, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary
            });
        });
        
        // Future improvements
        const futureCard = addElegantCard(slide, 5.2, 1.4, 4.3, 3.0, "Future Improvements");
        
        const improvements = [
            "Hyperparameter optimisation",
            "SHAP explainability",
            "Fairness audit",
            "MLOps pipeline",
            "External validation"
        ];
        
        improvements.forEach((imp, i) => {
            slide.addText("→", {
                x: 5.5, y: 2.2 + i * 0.45, w: 0.3, h: 0.3,
                fontSize: 14, color: THEME.primary.teal, bold: true
            });
            slide.addText(imp, {
                x: 5.9, y: 2.2 + i * 0.45, w: 3.2, h: 0.3,
                fontFace: FONT.primary, fontSize: FS.small,
                color: THEME.text.primary
            });
        });
        
        addFooter(slide, "Addressing these limitations will strengthen real-world applicability", "10/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 11: KEY FINDINGS
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.light };
        addHeader(slide, "Key Findings", "11/12");
        
        const findings = [
            { icon: "🏆", text: "CatBoost achieves best single-model performance (RMSE: 8.77)", color: THEME.primary.teal },
            { icon: "🔄", text: "Ensemble reduces individual model biases, improving robustness", color: "#2C5F9E" },
            { icon: "📊", text: "Study hours & attendance are strongest predictors (59% combined)", color: "#6D41A1" },
            { icon: "🚀", text: "Flask deployment enables real-time predictions via web UI & API", color: "#B45309" },
            { icon: "💾", text: "Serialised artefacts ensure consistent preprocessing", color: "#6B7A8D" }
        ];
        
        findings.forEach((finding, i) => {
            const y = 2.0 + i * 0.7;
            
            // Finding card
            slide.addShape("rect", {
                x: 0.5, y, w: 9.0, h: 0.6,
                fill: { color: THEME.background.card },
                line: { color: THEME.border.light },
                shadow: { type: "outer", blur: 2, offset: 1, angle: 45, color: "#000000", opacity: 0.03 }
            });
            
            slide.addText(finding.icon, {
                x: 0.7, y: y + 0.1, w: 0.5, h: 0.4,
                fontSize: 24
            });
            
            slide.addText(finding.text, {
                x: 1.3, y: y + 0.15, w: 8.0, h: 0.4,
                fontFace: FONT.primary, fontSize: FS.body,
                color: finding.color, bold: i < 2
            });
        });
        
        addFooter(slide, "Ensemble achieves 4.2% improvement over best individual model", "11/12");
    }

    // ─────────────────────────────────────────────────────
    // SLIDE 12: CONCLUSION
    // ─────────────────────────────────────────────────────
    {
        const slide = pres.addSlide();
        slide.background = { color: THEME.background.dark };
        
        // Title
        slide.addText("Conclusion", {
            x: 0.5, y: 0.8, w: 9.0, h: 0.8,
            fontFace: FONT.primary, fontSize: FS.heading, bold: true,
            color: THEME.text.light
        });
        
        // Teal accent line
        slide.addShape("rect", {
            x: 0.5, y: 1.6, w: 2.5, h: 0.03,
            fill: { color: THEME.primary.teal },
            line: { color: THEME.primary.teal }
        });
        
        // Summary points
        const summary = [
            "✓ Robust ensemble of Random Forest, CatBoost & Neural Network",
            "✓ Weighted averaging reduces prediction variance",
            "✓ End-to-end Flask deployment with consistent preprocessing",
            "✓ Feature importance reveals behavioural factors dominate",
            "✓ Framework for future educational data mining"
        ];
        
        summary.forEach((point, i) => {
            const y = 2.2 + i * 0.55;
            
            slide.addText("●", {
                x: 0.5, y, w: 0.3, h: 0.4,
                fontFace: FONT.primary, fontSize: 20,
                color: THEME.primary.teal
            });
            
            slide.addText(point, {
                x: 0.9, y, w: 8.5, h: 0.4,
                fontFace: FONT.primary, fontSize: FS.body,
                color: "#D0E0F0"
            });
        });
        
        // Final statement
        slide.addShape("rect", {
            x: 0.5, y: 5.0, w: 9.0, h: 0.5,
            fill: { color: "#1A3A5A" },
            line: { color: THEME.primary.teal }
        });
        
        slide.addText("Complete CI pipeline: Training → Evaluation → Deployment → Demonstration", {
            x: 0.5, y: 5.05, w: 9.0, h: 0.4,
            fontFace: FONT.primary, fontSize: FS.subheading,
            color: THEME.text.light, align: "center", valign: "middle"
        });
        
        // Page number
        slide.addText("12/12", {
            x: 9.0, y: 5.4, w: 0.8, h: 0.2,
            fontFace: FONT.primary, fontSize: FS.footnote,
            color: "#6A8FB0", align: "right"
        });
    }

    // Save the presentation
    await pres.writeFile({ fileName: "CI_VIVA_2024.pptx" });
    console.log("✅ Professional presentation generated successfully!");
}

buildPresentation().catch(console.error);