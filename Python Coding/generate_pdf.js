const { mdToPdf } = require('md-to-pdf');

(async () => {
  console.log("⏳ Starting PDF generation...");
  console.log("⚠️ This will take several minutes for 4800+ questions. Do not close the terminal.");
  
  try {
    await mdToPdf(
      { path: 'python_question_bank.md' },
      {
        dest: 'python_question_bank.pdf',
        // Set timeouts to 0 to prevent crashes on massive files
        launch_options: { timeout: 0 }, 
        pdf_options: { timeout: 0, format: 'A4' } 
      }
    );
    console.log("✅ SUCCESS: python_question_bank.pdf has been created in your folder!");
  } catch (error) {
    console.error("❌ Failed to generate PDF:", error);
  }
})();