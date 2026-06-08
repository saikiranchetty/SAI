const { mdToPdf } = require('md-to-pdf');

(async () => {
    console.log("⏳ Starting PDF generation... This will take a few minutes for 6,100 questions. Please wait!");
    
    try {
        await mdToPdf(
            { path: 'question_bank.md' }, 
            { 
                dest: 'question_bank.pdf',
                // This tells the browser to wait as long as necessary without timing out
                pdf_options: { timeout: 0 },
                launch_options: { timeout: 0 }
            }
        );
        console.log("✅ Successfully generated question_bank.pdf!");
    } catch (error) {
        console.error("❌ An error occurred:", error);
    }
})();