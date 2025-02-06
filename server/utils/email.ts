import { MailService } from '@sendgrid/mail';

// Check if the SendGrid API key exists in environment variables
if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

// Initialize the SendGrid mail service with the API key
const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  highSchool?: string;
  graduationYear?: string;
  isEighteen?: "yes" | "no";
  canWorkInUS?: "yes" | "no";
  hasDriverLicense?: "yes" | "no";
  reference1Name?: string;
  reference1Phone?: string;
  reference1Relationship?: string;
}

export async function sendContactFormNotification(formData: ContactFormData) {
  try {
    console.log('\n==== SENDING EMAIL NOTIFICATION ====');
    console.log('📧 Sender:', 'info@detech.org');
    console.log('📫 Recipient:', 'info@detech.org');
    console.log('↩️ Reply-To:', formData.email);
    console.log('📝 Form Data:', {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone
    });

    // First verify the API key is valid
    if (!process.env.SENDGRID_API_KEY?.startsWith('SG.')) {
      console.error('❌ Invalid SendGrid API key format');
      throw new Error('Invalid SendGrid API key format');
    }

    const htmlContent = `
      <h2>New Application Submission</h2>
      <p>A new application has been submitted on the DET website.</p>
      <h3>Contact Details:</h3>
      <ul>
        <li><strong>Name:</strong> ${formData.firstName} ${formData.lastName}</li>
        <li><strong>Email:</strong> ${formData.email}</li>
        <li><strong>Phone:</strong> ${formData.phone}</li>
        ${formData.address ? `<li><strong>Address:</strong> ${formData.address}</li>` : ''}
        ${formData.city ? `<li><strong>City:</strong> ${formData.city}</li>` : ''}
        ${formData.state ? `<li><strong>State:</strong> ${formData.state}</li>` : ''}
        ${formData.zipCode ? `<li><strong>ZIP Code:</strong> ${formData.zipCode}</li>` : ''}
      </ul>
      <h3>Education:</h3>
      <ul>
        ${formData.highSchool ? `<li><strong>High School:</strong> ${formData.highSchool}</li>` : ''}
        ${formData.graduationYear ? `<li><strong>Graduation Year:</strong> ${formData.graduationYear}</li>` : ''}
      </ul>
      <h3>Additional Information:</h3>
      <ul>
        ${formData.isEighteen ? `<li><strong>18 or older:</strong> ${formData.isEighteen}</li>` : ''}
        ${formData.canWorkInUS ? `<li><strong>Can work in US:</strong> ${formData.canWorkInUS}</li>` : ''}
        ${formData.hasDriverLicense ? `<li><strong>Has driver's license:</strong> ${formData.hasDriverLicense}</li>` : ''}
      </ul>
      ${formData.reference1Name ? `
      <h3>Reference:</h3>
      <ul>
        <li><strong>Name:</strong> ${formData.reference1Name}</li>
        ${formData.reference1Phone ? `<li><strong>Phone:</strong> ${formData.reference1Phone}</li>` : ''}
        ${formData.reference1Relationship ? `<li><strong>Relationship:</strong> ${formData.reference1Relationship}</li>` : ''}
      </ul>
      ` : ''}
    `;

    const msg = {
      to: 'info@detech.org',
      from: {
        email: 'info@detech.org',
        name: 'DET Website'
      },
      replyTo: formData.email,
      subject: 'New Application Submission',
      html: htmlContent,
      text: `
New Application Submission

Contact Details:
- Name: ${formData.firstName} ${formData.lastName}
- Email: ${formData.email}
- Phone: ${formData.phone}
${formData.address ? `- Address: ${formData.address}` : ''}
${formData.city ? `- City: ${formData.city}` : ''}
${formData.state ? `- State: ${formData.state}` : ''}
${formData.zipCode ? `- ZIP Code: ${formData.zipCode}` : ''}

Education:
${formData.highSchool ? `- High School: ${formData.highSchool}` : ''}
${formData.graduationYear ? `- Graduation Year: ${formData.graduationYear}` : ''}

Additional Information:
${formData.isEighteen ? `- 18 or older: ${formData.isEighteen}` : ''}
${formData.canWorkInUS ? `- Can work in US: ${formData.canWorkInUS}` : ''}
${formData.hasDriverLicense ? `- Has driver's license: ${formData.hasDriverLicense}` : ''}

${formData.reference1Name ? `Reference:
- Name: ${formData.reference1Name}
${formData.reference1Phone ? `- Phone: ${formData.reference1Phone}` : ''}
${formData.reference1Relationship ? `- Relationship: ${formData.reference1Relationship}` : ''}` : ''}
      `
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