const fs = require('fs');

// Updated URL with the correct Question Bank ID and perPage=273
fetch("https://test-api.pod.ai/api/question-list/shared-question-bank/34449515-2c82-4e6a-a068-e80deaac9f93/?page=1&perPage=273", {
  "headers": {
    "accept": "application/json, text/plain, */*",
    "accept-language": "en-US,en;q=0.9",
    "authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7IklEIjoiNjFlYjVjNDYtYjE5OC00NzM2LWE0OGItY2U4OTY3ZjM4ODZhIiwiQ3JlYXRlZEF0IjoiMjAyNS0xMi0zMVQwNjo0MjozOS43MzQ4MVoiLCJVcGRhdGVkQXQiOiIyMDI2LTAyLTA1VDA4OjA4OjA5LjAxNzIwNFoiLCJEZWxldGVkQXQiOm51bGwsIkVtYWlsIjoic2Fpa3Jpc2huYS5rQHN1aC5lZHUuaW4iLCJGaXJzdE5hbWUiOiJTYWkgS3Jpc2huYSIsIk1pZGRsZU5hbWUiOiIiLCJMYXN0TmFtZSI6IksiLCJQaG9uZU51bWJlciI6IiIsIlRoaXJkUGFydHlVc2VySUQiOiJRUjNpR3NDIiwiVGhpcmRQYXJ0eVByb3ZpZGVyVHlwZSI6MSwiUHJvZmlsZVBpY3R1cmUiOiIifSwic3NvVHlwZSI6IkNhbHl4UG9kIiwiZXhwIjoxNzgwNzM5OTIyfQ.M5ZgbV1sWYWMimqb6H5vvkoZ7-QdS4eRrT7I-JS7cMk",
    "organisation-id": "a7162683-8a03-4d93-8ce0-15232ddf744f"
  },
  "referrer": "https://test.pod.ai/",
  "method": "GET",
  "mode": "cors",
  "credentials": "include"
})
.then(response => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
})
.then(parsedData => {
  console.log("Data fetched, starting formatting...");

  const questions = parsedData.data?.result || parsedData.data || parsedData.results || parsedData;

  if (!Array.isArray(questions)) {
      console.error("❌ Error: Could not find the array of questions. Check your JSON structure.");
      return;
  }

  let markdownOutput = `# Python Coding Question Bank\n\n`;
  markdownOutput += `*Total Questions: ${questions.length}*\n`;
  markdownOutput += `*Generated on: ${new Date().toLocaleDateString()}*\n\n---\n\n`;

  questions.forEach((q, index) => {
      let title = q.title || q.questionTitle || q.placeHolder || q.name || "Untitled Question";
      
      if (typeof title === 'string') {
          title = title.replace(/<[^>]*>?/gm, '').replace(/\n/g, " ").trim();
      }
      markdownOutput += `### ${index + 1}. ${title}\n\n`;
      
      const type = q.type || q.questionType || "Coding Question";
      const complexity = q.complexity || q.complexityLevel || "N/A";
      const marks = q.marks || q.score || "1";
      
      markdownOutput += `- **Type:** ${type}\n`;
      markdownOutput += `- **Complexity:** ${complexity}\n`;
      markdownOutput += `- **Marks:** ${marks}\n\n`;
      
      if (q.questionContent && Array.isArray(q.questionContent)) {
          markdownOutput += `**Description:**\n\n`;
          q.questionContent.forEach(content => {
              if (content.body) {
                  let cleanBody = content.body.replace(/<[^>]*>?/gm, '').trim();
                  markdownOutput += `${cleanBody}\n\n`;
              }
          });
      }
      
      // Kept options block just in case, though coding questions usually don't have multiple choice options
      if (q.options && Array.isArray(q.options)) {
          markdownOutput += `**Options:**\n`;
          q.options.forEach((opt, optIndex) => {
              let optText = opt.text || opt.body || opt.value || opt.label || `Option ${optIndex + 1}`;
              if (typeof optText === 'string') {
                  optText = optText.replace(/<[^>]*>?/gm, '').trim();
              }
              const isCorrect = opt.isCorrect ? " *(✅ Correct)*" : "";
              markdownOutput += `${String.fromCharCode(65 + optIndex)}. ${optText}${isCorrect}\n`;
          });
          markdownOutput += `\n`;
      }

      markdownOutput += `---\n\n`; 
  });

  fs.writeFileSync('python_coding_questions_273.md', markdownOutput);
  console.log('✅ Successfully generated python_coding_questions_273.md in your current folder!');
})
.catch(error => console.error("Fetch error:", error));