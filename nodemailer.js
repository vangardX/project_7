const fs = require("fs");
const nodemailer = require("nodemailer");

// Load company list from JSON
const companies = JSON.parse(fs.readFileSync("companies.json", "utf8")).companies;

// Configure Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com",  // Replace with your Gmail address
    pass: "your-app-password"       // Replace with your Gmail App Password
  }
});

// Path to your resume file
const resumePath = "./Aman Rembersu 1.0.0.pdf";

// Delay function to avoid rate limits
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// Function to send emails
async function sendEmails() {
  console.log(`Starting to send emails to ${companies.length} companies...\n`);
  
  for (let i = 0; i < companies.length; i++) {
    const company = companies[i];
    
    try {
      // HTML formatted email edit according to your context
      const htmlContent = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <p>Dear Hiring Manager,</p>
          
          <p>I am writing to express my strong interest in IT-related opportunities at <strong>${company.name}</strong>. As a recent BCA graduate currently pursuing my Master's in Computer Applications in Pune, I am eager to contribute my skills and passion for technology to your esteemed organization.</p>
          
          <p>I am enthusiastic about learning new technologies and contributing to innovative projects. I believe my technical foundation, combined with my dedication to continuous learning, would make me a valuable addition to your team.</p>
          
          <p>I have attached my resume for your review and would welcome the opportunity to discuss how I can contribute to ${company.name}. I am available for an interview at your earliest convenience.</p>
          
          <p>Thank you for considering my application. I look forward to hearing from you.</p>
          
          <p>Best regards,<br>
          <strong>Aman Vinesh Rembersu</strong><br>
           amanrembersu13@gmail.com<br>
           +91 8010479236</p>
        </div>
      `;

      // Plain text version (fallback) edit accordint your context
      const textContent = `Dear Hiring Manager,

I am writing to express my strong interest in IT-related opportunities at ${company.name}. As a recent BCA graduate currently pursuing my Master's in Computer Applications in Pune, I am eager to contribute my skills and passion for technology to your esteemed organization.



I am enthusiastic about learning new technologies and contributing to innovative projects. I believe my technical foundation, combined with my dedication to continuous learning, would make me a valuable addition to your team.

I have attached my resume for your review and would welcome the opportunity to discuss how I can contribute to ${company.name}. I am available for an interview at your earliest convenience.

Thank you for considering my application. I look forward to hearing from you.

Best regards,
Your name
youremail@gmail.com
+91 8010479236`;

      // Send email
      let info = await transporter.sendMail({
        from: `"Your name" <youremail@gmail.com>`, // Replace with your Gmail
        to: company.email,
        subject: `Application for IT Position `,
        text: textContent,
        html: htmlContent,
        attachments: [
          {
            filename: "Aman_Rembersu_Resume.pdf",
            path: resumePath
          }
        ]
      });

      console.log(`✓ [${i + 1}/${companies.length}] Email sent to ${company.name} (${company.email})`);
      console.log(`  Message ID: ${info.messageId}\n`);

      // Wait 30 seconds between emails to avoid rate limits
      if (i < companies.length - 1) {
        console.log(`  Waiting 30 seconds before next email...`);
        await delay(30000);
      }

    } catch (error) {
      console.error(`✗ Failed to send to ${company.name} (${company.email}):`, error.message);
    }
  }
  
  console.log(`\nEmail campaign completed! Sent to ${companies.length} companies.`);
}

// Run the email sender
sendEmails().catch(console.error);
