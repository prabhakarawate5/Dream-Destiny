// Email Service - Real-time email notification system
// In a production environment, this would integrate with services like:
// - SendGrid, Mailgun, AWS SES, or Resend
// For demonstration, we'll simulate the email sending process

interface EmailData {
  to: string;
  subject: string;
  html: string;
}

export const sendWelcomeEmail = async (userData: {
  name: string;
  email: string;
  password?: string;
}) => {
  const emailContent = generateWelcomeEmail(userData);
  
  // Simulate sending email
  console.log("=== SENDING WELCOME EMAIL ===");
  console.log("To:", userData.email);
  console.log("Subject:", emailContent.subject);
  console.log("Content:", emailContent.html);
  console.log("============================");

  // In production, you would use an actual email service:
  /*
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'TravelExplore <noreply@travelexplore.com>',
        to: [userData.email],
        subject: emailContent.subject,
        html: emailContent.html,
      }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to send email');
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
  */

  // Simulate successful email sending
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Email sent successfully!" });
    }, 1000);
  });
};

export const sendDealClaimEmail = async (claimData: {
  name: string;
  email: string;
  dealTitle: string;
  discount: string;
  discountPrice: string;
  dealCode: string;
}) => {
  const emailContent = generateDealClaimEmail(claimData);
  
  console.log("=== SENDING DEAL CLAIM EMAIL ===");
  console.log("To:", claimData.email);
  console.log("Subject:", emailContent.subject);
  console.log("Content:", emailContent.html);
  console.log("================================");

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Deal confirmation email sent!" });
    }, 1000);
  });
};

function generateWelcomeEmail(userData: {
  name: string;
  email: string;
  password?: string;
}) {
  return {
    subject: "Welcome to TravelExplore - Your Account is Ready! ✈️",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2563EB 0%, #1E40AF 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2563EB; }
          .button { display: inline-block; background: #2563EB; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          .highlight { color: #2563EB; font-weight: bold; }
          ul { list-style: none; padding: 0; }
          ul li { padding: 8px 0; }
          ul li:before { content: "✓ "; color: #10b981; font-weight: bold; margin-right: 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">Welcome to TravelExplore! 🎉</h1>
            <p style="margin: 10px 0 0 0;">Your journey begins here</p>
          </div>
          
          <div class="content">
            <p>Dear <strong>${userData.name}</strong>,</p>
            
            <p>Thank you for joining TravelExplore! Your account has been successfully created, and you're now part of our growing community of travelers exploring India and beyond.</p>
            
            <div class="info-box">
              <h3 style="margin-top: 0; color: #2563EB;">Your Account Details</h3>
              <p><strong>Email:</strong> ${userData.email}</p>
              <p style="color: #dc2626; font-size: 14px; margin-top: 15px;">
                ⚠️ Please keep this information secure and change your password after first login.
              </p>
            </div>
            
            <h3 style="color: #2563EB;">What You Can Do Now:</h3>
            <ul>
              <li>Explore our handpicked destinations across India</li>
              <li>Book unique experiences with local experts</li>
              <li>Claim exclusive travel deals and discounts</li>
              <li>Join small group adventures</li>
              <li>Access flexible booking options</li>
            </ul>
            
            <div style="text-align: center;">
              <a href="https://travelexplore.com/signin" class="button">Login to Your Account</a>
            </div>
            
            <div style="background: #fef3c7; padding: 15px; border-radius: 6px; margin-top: 20px;">
              <p style="margin: 0;"><strong>🎁 Special Welcome Offer:</strong></p>
              <p style="margin: 5px 0 0 0;">Get 10% off on your first booking! Use code: <span class="highlight">WELCOME10</span></p>
            </div>
            
            <p style="margin-top: 30px;">If you have any questions or need assistance, our support team is here to help 24/7.</p>
            
            <p>Happy Travels!<br>
            <strong>The TravelExplore Team</strong></p>
          </div>
          
          <div class="footer">
            <p>© 2025 TravelExplore. All rights reserved.</p>
            <p>This is an automated email. Please do not reply to this message.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };
}

function generateDealClaimEmail(claimData: {
  name: string;
  dealTitle: string;
  discount: string;
  discountPrice: string;
  dealCode: string;
}) {
  return {
    subject: `Deal Claimed Successfully - ${claimData.discount} Off! 🎉`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .deal-box { background: white; padding: 25px; border-radius: 8px; margin: 20px 0; border: 2px solid #ea580c; }
          .code-box { background: #fef3c7; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">🎉 Deal Claimed Successfully!</h1>
          </div>
          
          <div class="content">
            <p>Dear <strong>${claimData.name}</strong>,</p>
            
            <p>Congratulations! You've successfully claimed an exclusive deal.</p>
            
            <div class="deal-box">
              <h3 style="margin-top: 0; color: #ea580c;">${claimData.dealTitle}</h3>
              <p style="font-size: 24px; color: #16a34e; margin: 10px 0;">
                <strong>${claimData.discount}</strong>
              </p>
              <p>Discounted Price: <strong style="color: #ea580c; font-size: 20px;">${claimData.discountPrice}</strong></p>
            </div>
            
            <div class="code-box">
              <p style="margin: 0 0 10px 0;">Your Deal Code:</p>
              <p style="font-size: 28px; font-weight: bold; color: #ea580c; margin: 0; letter-spacing: 2px;">
                ${claimData.dealCode}
              </p>
            </div>
            
            <p><strong>What's Next?</strong></p>
            <p>Use this code when booking to unlock your exclusive discount. The deal has been saved to your account for easy access.</p>
            
            <p>Happy Travels!<br>
            <strong>The TravelExplore Team</strong></p>
          </div>
          
          <div class="footer">
            <p>© 2025 TravelExplore. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };
}
