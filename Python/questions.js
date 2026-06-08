const fs = require('fs');

// File names to match the extraction script
const inputFilename = 'all_6100_questions.json';
const outputFilename = 'question_bank.md';

try {
    // Load the JSON data
    const rawData = fs.readFileSync(inputFilename, 'utf-8');
    const questions = JSON.parse(rawData);

    let markdownOutput = `# Python Assessment Bank\n\n`;
    markdownOutput += `*Generated on: ${new Date().toLocaleDateString()}*\n\n---\n\n`;

    questions.forEach((q, index) => {
        // 1. Title (with a fallback if placeHolder is empty)
        const title = q.placeHolder ? q.placeHolder.trim() : 'Untitled Question';
        markdownOutput += `## ${index + 1}. ${title}\n\n`;
        
        // 2. Metadata (Tags & Complexity)
        // Using optional chaining (?.) to prevent crashes if tags are missing
        const topics = q.tags?.topicTags?.join(', ') || 'None';
        const concepts = q.tags?.conceptTags?.join(', ') || 'None';
        const complexity = q.complexityLevel ?? 'N/A';
        
        markdownOutput += `**Topic:** ${topics} | **Concept:** ${concepts} | **Complexity:** ${complexity}\n\n`;
        
        // 3. Extract and append the content body
        if (q.questionContent && Array.isArray(q.questionContent)) {
            q.questionContent.forEach(content => {
                const body = content.body ? content.body.trim() : '';
                if (body) {
                    markdownOutput += `${body}\n\n`;
                }
            });
        }
        
        markdownOutput += `---\n\n`; // Section divider
    });

    // Save to a new Markdown file
    fs.writeFileSync(outputFilename, markdownOutput, 'utf-8');
    console.log(`✅ Successfully generated ${outputFilename}!`);

} catch (error) {
    console.error("❌ An error occurred:", error.message);
}