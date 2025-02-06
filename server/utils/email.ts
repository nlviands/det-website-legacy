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
  company?: string; // Optional for contact form
  service: string;
  message: string;
}

export async function sendContactFormNotification(formData: ContactFormData) {
  try {
    console.log('\n==== SENDING EMAIL NOTIFICATION ====');
    console.log('📧 Sender:', 'info@detech.org');
    console.log('📫 Recipient:', 'info@detech.org');
    console.log('↩️ Reply-To:', formData.email);
    console.log('📝 Form Data:', {
      name: formData.name,
      email: formData.email,
      service: formData.service,
      messageLength: formData.message?.length
    });

    // First verify the API key is valid
    if (!process.env.SENDGRID_API_KEY?.startsWith('SG.')) {
      console.error('❌ Invalid SendGrid API key format');
      throw new Error('Invalid SendGrid API key format');
    }

    // Determine if this is a job application or regular contact form
    const isJobApplication = formData.service === 'Job Application';

    const htmlContent = isJobApplication ? formData.message : `
      <h2>New Contact Form Submission</h2>
      <p>A new contact form has been submitted on the DET website.</p>
      <h3>Contact Details:</h3>
      <ul>
        <li><strong>Name:</strong> ${formData.name}</li>
        <li><strong>Email:</strong> ${formData.email}</li>
        ${formData.company ? `<li><strong>Company:</strong> ${formData.company}</li>` : ''}
        <li><strong>Service Requested:</strong> ${formData.service}</li>
      </ul>
      <h3>Message:</h3>
      <p>${formData.message}</p>
    `;

    const msg = {
      to: 'info@detech.org',
      from: {
        email: 'info@detech.org',
        name: 'DET Website'
      },
      replyTo: formData.email,
      subject: isJobApplication ? 'New Job Application Received' : 'New Contact Form Submission',
      html: htmlContent,
      text: isJobApplication ? formData.message : 
        `New Contact Form Submission\n\nName: ${formData.name}\nEmail: ${formData.email}${formData.company ? `\nCompany: ${formData.company}` : ''}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
    };

    console.log('🚀 Sending email with configuration:', {
      to: msg.to,
      from: msg.from,
      replyTo: msg.replyTo,
      subject: msg.subject
    });

    const [response] = await mailService.send(msg);

    console.log('📬 SendGrid API Response:', {
      statusCode: response?.statusCode,
      headers: response?.headers,
      body: response?.body
    });

    if (response?.statusCode === 202) {
      console.log('✅ Email sent successfully!');
      return true;
    } else {
      console.error('⚠️ Unexpected SendGrid response status:', response?.statusCode);
      return false;
    }
  } catch (error: any) {
    console.error('\n💥 Failed to send email notification:');
    console.error('Error message:', error.message);
    if (error.response) {
      console.error('SendGrid error details:', {
        code: error.code,
        response: error.response.body
      });
    }
    return false;
  } finally {
    console.log('==== END EMAIL NOTIFICATION ====\n');
  }
}
