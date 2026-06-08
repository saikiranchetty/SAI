const fs = require('fs');

// 1. Load the JSON data
const fileName = 'all_2763_questions.json';
console.log(`Reading ${fileName}...`);
const rawData = fs.readFileSync(fileName, 'utf-8');
const parsedData = JSON.parse(rawData);

// 2. Flatten the paginated arrays
// Since the fetch script grabbed data page-by-page, we need to extract the actual 
// question items from each page's response and flatten them into one big array.
let questions = [];
if (Array.isArray(parsedData)) {
    parsedData.forEach(page => {
        // Find the actual array inside the page response 
        // (API responses usually wrap lists in 'data', 'items', 'results', etc.)
        const pageItems = page.data || page.items || page.results || page.questions || page;
        if (Array.isArray(pageItems)) {
            questions.push(...pageItems);
        } else {
            questions.push(page); // Fallback
        }
    });
} else {
    questions = parsedData.data || parsedData.items || parsedData.results || parsedData.questions || [parsedData];
}

if (!Array.isArray(questions) || questions.length === 0) {
    console.error("❌ Error: Could not find the array of questions. Check your JSON structure.");
    process.exit(1);
}

// 3. Set up the Markdown document header
let markdownOutput = `# HTML & Web Technologies Question Bank\n\n`;
markdownOutput += `*Total Questions Extracted: ${questions.length}*\n`;
markdownOutput += `*Generated on: ${new Date().toLocaleDateString()}*\n\n---\n\n`;

// 4. Loop through and format each question
questions.forEach((q, index) => {
    // --- TITLE ---
    let title = q.title || q.name || q.questionTitle || q.placeHolder || "Untitled Question";
    
    // Clean up title line breaks and HTML tags if present for neat Markdown
    if (typeof title === 'string') {
        title = title.replace(/\n/g, " ").replace(/<[^>]*>?/gm, '').trim();
    }
    markdownOutput += `### ${index + 1}. ${title}\n\n`;
    
    // --- METADATA ---
    const type = q.type || q.questionType || "Single Select";
    const complexity = q.complexityLevel || q.complexity || q.difficulty || "N/A"; 
    const createdAt = q.createdAt || "N/A";
    
    markdownOutput += `- **Type:** ${type}\n`;
    markdownOutput += `- **Complexity:** ${complexity}\n`;
    markdownOutput += `- **Created At:** ${createdAt}\n\n`;
    
    // --- EXTENDED CONTENT (If body exists separate from title) ---
    if (q.questionContent && Array.isArray(q.questionContent)) {
        markdownOutput += `**Description:**\n\n`;
        q.questionContent.forEach(content => {
            if (content.body) {
                // Strip raw HTML tags from body if needed: .replace(/<[^>]*>?/gm, '')
                markdownOutput += `${content.body}\n\n`; 
            }
        });
    } else if (q.body || q.content) {
        let cleanBody = (q.body || q.content).replace(/<[^>]*>?/gm, ''); // Strips HTML tags
        if (cleanBody !== title) { // Prevent duplicating the title if it's the same
            markdownOutput += `**Description:**\n\n${cleanBody}\n\n`;
        }
    }
    
    // --- OPTIONS (For Single Select MCQs) ---
    if (q.options && Array.isArray(q.options)) {
        markdownOutput += `**Options:**\n`;
        q.options.forEach((opt, optIndex) => {
            let optText = opt.text || opt.body || opt.value || opt.label || `Option ${optIndex + 1}`;
            optText = typeof optText === 'string' ? optText.replace(/<[^>]*>?/gm, '').trim() : optText;
            const isCorrect = opt.isCorrect ? " *(✅ Correct)*" : "";
            markdownOutput += `${String.fromCharCode(65 + optIndex)}. ${optText}${isCorrect}\n`;
        });
        markdownOutput += `\n`;
    }

    markdownOutput += `---\n\n`; // Section divider
});

// 5. Save to a new Markdown file
const outputFileName = 'html_question_bank.md';
fs.writeFileSync(outputFileName, markdownOutput);
console.log(`✅ Successfully generated ${outputFileName} with ${questions.length} questions!`);