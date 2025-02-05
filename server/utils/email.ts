import { MailService } from '@sendgrid/mail';

// Check if the SendGrid API key exists in environment variables
if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

// Initialize the SendGrid mail service with the API key
const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  service: string;
}

export async function sendContactFormNotification(formData: ContactFormData) {
  try {
    console.log('🚀 Starting email notification process...');
    console.log('📝 Form data received:', {
      name: formData.name,
      email: formData.email,
      service: formData.service,
      company: formData.company,
      messageLength: formData.message?.length
    });

    // First verify the API key is valid
    if (!process.env.SENDGRID_API_KEY?.startsWith('SG.')) {
      console.error('❌ Invalid SendGrid API key format');
      throw new Error('Invalid SendGrid API key format');
    }

    const htmlContent = `
      <h2>New Contact Form Submission</h2>
      <p>A new contact form has been submitted on the DET website.</p>
      <h3>Contact Details:</h3>
      <ul>
        <li><strong>Name:</strong> ${formData.name}</li>
        <li><strong>Email:</strong> ${formData.email}</li>
        <li><strong>Company:</strong> ${formData.company || 'Not provided'}</li>
        <li><strong>Service Requested:</strong> ${formData.service}</li>
      </ul>
      <h3>Message:</h3>
      <p>${formData.message}</p>
    `;

    const msg = {
      to: 'info@detech.org',
      from: {
        email: 'noreply@detech.org',
        name: 'DET Website Contact Form'
      },
      replyTo: formData.email,
      subject: 'New Contact Form Submission',
      html: htmlContent,
      text: `New Contact Form Submission\n\nName: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'Not provided'}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
    };

    console.log('📧 Preparing to send email with configuration:', {
      to: msg.to,
      from: msg.from,
      replyTo: msg.replyTo,
      subject: msg.subject,
      apiKeyPresent: !!process.env.SENDGRID_API_KEY,
      apiKeyFormat: process.env.SENDGRID_API_KEY?.startsWith('SG.')
    });

    const [response] = await mailService.send(msg);

    console.log('📬 SendGrid API response:', {
      statusCode: response.statusCode,
      headers: response.headers,
      body: response.body
    });

    if (response.statusCode !== 202) {
      console.error('⚠️ Unexpected SendGrid response status:', response.statusCode);
      return false;
    }

    return true;
  } catch (error: any) {
    console.error('💥 Failed to send email notification. Full error:', error);
    if (error.response) {
      console.error('❌ SendGrid API error response:', error.response.body);
    }
    return false;
  }
}