const fs = require('fs');
const path = require('path');

function mdToHtml(mdContent, title) {
    // Simple MD to HTML conversion for headers, bold, and lists
    let html = mdContent
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^\* (.*$)/gim, '<li>$1</li>')
        .replace(/^\- (.*$)/gim, '<li>$1</li>')
        .replace(/\*\*(.*)\*\*/gim, '<b>$1</b>')
        .replace(/\*(.*)\*/gim, '<i>$1</i>');
    
    // Wrap lists
    html = html.replace(/(<li>.*<\/li>)/gms, '<ul>$1</ul>');
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <title>${title}</title>
        <style>
            body { font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; max-width: 800px; margin: 40px auto; padding: 20px; color: #333; }
            h1 { color: #002147; border-bottom: 2px solid #B8860B; padding-bottom: 10px; }
            h2 { color: #003366; margin-top: 30px; }
            h3 { color: #B8860B; }
            ul { margin-bottom: 20px; }
            li { margin-bottom: 8px; }
            .tip { background: #fdf5e6; padding: 15px; border-left: 5px solid #B8860B; font-style: italic; margin: 20px 0; }
            hr { border: 0; border-top: 1px solid #ddd; margin: 40px 0; }
            @media print {
                body { margin: 0; padding: 0; }
                button { display: none; }
            }
        </style>
    </head>
    <body>
        <button onclick="window.print()" style="padding: 10px 20px; background: #002147; color: white; border: none; border-radius: 5px; cursor: pointer; float: right;">Save as PDF / Print</button>
        ${html}
    </body>
    </html>`;
}

const dir = 'd:/BIT/2nd semi/assign/ML/ML/CI/viva/';
const files = [
    { in: 'VIVA_SPEAKER_NOTES.md', out: 'VIVA_SPEAKER_NOTES.html', title: 'Viva Speaker Notes' },
    { in: 'VIVA_EXPLANATION_AND_SCRIPT.md', out: 'VIVA_EXPLANATION_AND_SCRIPT.html', title: 'Detailed Viva Explanation' }
];

files.forEach(f => {
    const content = fs.readFileSync(path.join(dir, f.in), 'utf8');
    const html = mdToHtml(content, f.title);
    fs.writeFileSync(path.join(dir, f.out), html);
    console.log(`Generated HTML for PDF: ${f.out}`);
});
