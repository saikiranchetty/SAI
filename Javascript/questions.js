const fs = require('fs');

// 1. Load the JSON data
// Make sure you saved your browser console JSON output to 'questions.json'
const rawData = fs.readFileSync('questions.json', 'utf-8');
const parsedData = JSON.parse(rawData);

// API responses from POD often wrap the array. We check common paths.
const questions = parsedData.data?.result || parsedData.data || parsedData.results || parsedData;

if (!Array.isArray(questions)) {
    console.error("❌ Error: Could not find the array of questions. Check your JSON structure.");
    process.exit(1);
}

// 2. Set up the Markdown document header
let markdownOutput = `# Javascript Question Bank\n\n`;
markdownOutput += `*Total Questions: ${questions.length}*\n`;
markdownOutput += `*Generated on: ${new Date().toLocaleDateString()}*\n\n---\n\n`;

// 3. Loop through and format each question
questions.forEach((q, index) => {
    // --- TITLE ---
    let title = q.title || q.questionTitle || q.placeHolder || q.name || "Untitled Question";
    
    // Clean up HTML tags and line breaks for neat Markdown
    if (typeof title === 'string') {
        title = title.replace(/<[^>]*>?/gm, '').replace(/\n/g, " ").trim();
    }
    markdownOutput += `### ${index + 1}. ${title}\n\n`;
    
    // --- METADATA ---
    const type = q.type || q.questionType || "Single Select";
    const complexity = q.complexity || q.complexityLevel || "N/A";
    const marks = q.marks || q.score || "1";
    
    markdownOutput += `- **Type:** ${type}\n`;
    markdownOutput += `- **Complexity:** ${complexity}\n`;
    markdownOutput += `- **Marks:** ${marks}\n\n`;
    
    // --- EXTENDED CONTENT (If available) ---
    if (q.questionContent && Array.isArray(q.questionContent)) {
        markdownOutput += `**Description:**\n\n`;
        q.questionContent.forEach(content => {
            if (content.body) {
                // Strip HTML from the body content as well
                let cleanBody = content.body.replace(/<[^>]*>?/gm, '').trim();
                markdownOutput += `${cleanBody}\n\n`;
            }
        });
    }
    
    // --- OPTIONS (For Single Select / Multiple Choice) ---
    if (q.options && Array.isArray(q.options)) {
        markdownOutput += `**Options:**\n`;
        q.options.forEach((opt, optIndex) => {
            let optText = opt.text || opt.body || opt.value || opt.label || `Option ${optIndex + 1}`;
            // Strip HTML from options
            if (typeof optText === 'string') {
                optText = optText.replace(/<[^>]*>?/gm, '').trim();
            }
            const isCorrect = opt.isCorrect ? " *(✅ Correct)*" : "";
            markdownOutput += `${String.fromCharCode(65 + optIndex)}. ${optText}${isCorrect}\n`;
        });
        markdownOutput += `\n`;
    }

    markdownOutput += `---\n\n`; // Section divider
});

// 4. Save to a new Markdown file
fs.writeFileSync('javascript_question_bank.md', markdownOutput);
console.log('✅ Successfully generated javascript_question_bank.md!');