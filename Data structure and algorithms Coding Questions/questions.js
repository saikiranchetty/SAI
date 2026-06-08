const fs = require('fs');

// 1. Load the JSON data
const rawData = fs.readFileSync('questions.json', 'utf-8');
const parsedData = JSON.parse(rawData);

// Extract the array whether it's wrapped or not.
const questions = parsedData.data || parsedData.results || parsedData;

if (!Array.isArray(questions)) {
    console.error("❌ Error: Could not find the array of questions. Check your JSON structure.");
    process.exit(1);
}

// 2. Set up the Markdown document header
let markdownOutput = `# Data Structure and Algorithms Coding Questions\n\n`;
markdownOutput += `*Total Questions: ${questions.length}*\n`;
markdownOutput += `*Generated on: ${new Date().toLocaleDateString()}*\n\n---\n\n`;

// 3. Loop through and format each question
questions.forEach((q, index) => {
    // --- TITLE FIX ---
    // Added q.placeHolder to properly extract the title from your specific JSON
    let title = q.placeHolder || q.title || q.name || q.questionTitle || "Untitled Question";
    
    // Clean up title line breaks for neat Markdown
    if (typeof title === 'string') {
        title = title.replace(/\n/g, " ").trim();
    }
    markdownOutput += `### ${index + 1}. ${title}\n\n`;
    
    // --- METADATA FIX ---
    const type = q.type || q.questionType || "Coding Question";
    const taxonomy = q.taxonomy || "Apply";
    // Added q.complexityLevel to properly extract complexity
    const complexity = q.complexityLevel || q.complexity || q.difficulty || "N/A"; 
    const createdAt = q.createdAt || "N/A";
    
    markdownOutput += `- **Type:** ${type}\n`;
    markdownOutput += `- **Taxonomy:** ${taxonomy}\n`;
    markdownOutput += `- **Complexity:** ${complexity}\n`;
    markdownOutput += `- **Created At:** ${createdAt}\n\n`;
    
    // --- EXTENDED CONTENT ---
    if (q.questionContent && Array.isArray(q.questionContent)) {
        markdownOutput += `**Problem Description:**\n\n`;
        q.questionContent.forEach(content => {
            if (content.body) {
                markdownOutput += `${content.body}\n\n`;
            }
        });
    } else if (q.body || q.content) {
        markdownOutput += `**Problem Description:**\n\n${q.body || q.content}\n\n`;
    }
    
    // --- OPTIONS (For MCQs if any exist) ---
    if (q.options && Array.isArray(q.options)) {
        markdownOutput += `**Options:**\n`;
        q.options.forEach((opt, optIndex) => {
            const optText = opt.text || opt.body || opt.value || opt.label || `Option ${optIndex + 1}`;
            const isCorrect = opt.isCorrect ? " *(✅ Correct)*" : "";
            markdownOutput += `${String.fromCharCode(65 + optIndex)}. ${optText}${isCorrect}\n`;
        });
        markdownOutput += `\n`;
    }

    markdownOutput += `---\n\n`; // Section divider
});

// 4. Save to a new Markdown file
fs.writeFileSync('coding_question_bank.md', markdownOutput);
console.log('✅ Successfully generated coding_question_bank.md!');