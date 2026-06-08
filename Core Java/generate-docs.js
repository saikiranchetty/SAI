const fs = require('fs');

// Load the JSON data
const rawData = fs.readFileSync('questions.json', 'utf-8');
const questions = JSON.parse(rawData);

let markdownOutput = `# Full Stack Assessment Bank\n\n`;
markdownOutput += `*Generated on: ${new Date().toLocaleDateString()}*\n\n---\n\n`;

questions.forEach((q, index) => {
    // 1. Title
    markdownOutput += `## ${index + 1}. ${q.placeHolder}\n\n`;
    
    // 2. Metadata (Tags & Complexity)
    const topics = q.tags.topicTags.join(', ');
    const concepts = q.tags.conceptTags.join(', ');
    markdownOutput += `**Topic:** ${topics} | **Concept:** ${concepts} | **Complexity:** ${q.complexityLevel}\n\n`;
    
    // 3. Extract and append the HTML content
    q.questionContent.forEach(content => {
        // Optional: You can write a small regex here to strip HTML tags if you want PURE text, 
        // but Markdown natively supports rendering HTML, so leaving it as-is works perfectly.
        markdownOutput += `${content.body}\n\n`;
    });
    
    markdownOutput += `---\n\n`; // Section divider
});

// Save to a new Markdown file
fs.writeFileSync('question_bank.md', markdownOutput);
console.log('✅ Successfully generated question_bank.md!');