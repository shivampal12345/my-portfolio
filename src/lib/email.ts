import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const emailFrom = process.env.EMAIL_FROM || 'Portfolio <onboarding@resend.dev>';
const contactEmail = process.env.CONTACT_EMAIL || 'samratpal1997@gmail.com';
const portfolioOwnerName = process.env.PORTFOLIO_OWNER_NAME || 'Portfolio Owner';
const portfolioWebsiteName = process.env.PORTFOLIO_WEBSITE_NAME || 'Portfolio Website';

export interface EmailData {
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail(data: EmailData) {
  try {
    const { name, email, message } = data;

    const { data: emailData, error } = await resend.emails.send({
      from: emailFrom,
      to: [contactEmail],
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Message:</strong></p>
            <div style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #007acc;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          <p style="color: #666; font-size: 14px;">
            This message was sent from your portfolio contact form.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: emailData };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: 'Failed to send email' };
  }
}

export async function sendConfirmationEmail(data: EmailData) {
  try {
    const { name, email } = data;

    const { data: emailData, error } = await resend.emails.send({
      from: emailFrom,
      to: [email],
      subject: 'Thank you for contacting me!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Thank you for reaching out!</h2>
          <p>Hi ${name},</p>
          <p>Thank you for contacting me through my portfolio. I've received your message and will get back to you as soon as possible, usually within 24 hours.</p>
          <p>In the meantime, feel free to check out my projects and connect with me on social media.</p>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Best regards,</strong><br>
            ${portfolioOwnerName}<br>
            ${portfolioWebsiteName}</p>
          </div>
          <p style="color: #666; font-size: 14px;">
            This is an automated response. Please do not reply to this email.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Confirmation email error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: emailData };
  } catch (error) {
    console.error('Confirmation email send error:', error);
    return { success: false, error: 'Failed to send confirmation email' };
  }
}