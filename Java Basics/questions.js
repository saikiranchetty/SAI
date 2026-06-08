const fs = require('fs');

fetch("https://test-api.pod.ai/api/question-list/shared-question-bank/7704d421-221f-43d9-96cd-31e1889d65e5/?page=1&perPage=2425", {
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

  // API responses from POD often wrap the array. We check common paths.
  const questions = parsedData.data?.result || parsedData.data || parsedData.results || parsedData;

  if (!Array.isArray(questions)) {
      console.error("❌ Error: Could not find the array of questions. Check your JSON structure.");
      return;
  }

  // 2. Set up the Markdown document header
  let markdownOutput = `# Java Basics Question Bank\n\n`;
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
  fs.writeFileSync('java_basics_question_bank.md', markdownOutput);
  console.log('✅ Successfully generated java_basics_question_bank.md!');
})
.catch(error => console.error("Fetch error:", error));