import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  console.log('📧 Contact form API route called');
  
  try {
    const body = await request.json();
    console.log('📧 Received form data:', { ...body, message: body.message?.substring(0, 50) + '...' });
    
    const {
      name,
      email,
      phone,
      service,
      message,
      preferredContact,
      projectTimeline,
    } = body;

    // Ensure all required fields are present (optional: add more validation)
    if (!name || !email || !message) {
      console.error('📧 Missing required fields:', { name: !!name, email: !!email, message: !!message });
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    // Log environment variable status
    console.log('📧 Environment check:', {
      RESEND_API_KEY: !!process.env.RESEND_API_KEY,
      EMAIL_FROM_ADDRESS: process.env.EMAIL_FROM_ADDRESS || 'NOT SET',
      EMAIL_TO: process.env.EMAIL_TO || 'Using default: msg@tylerlundin.me'
    });

    // Ensure Resend API key is set
    if (!process.env.RESEND_API_KEY) {
      console.error('📧 Resend API key is not set in environment variables.');
      return NextResponse.json({ message: 'Server configuration error: Missing Resend API key.' }, { status: 500 });
    }
    
    // Add a check for EMAIL_FROM_ADDRESS
    if (!process.env.EMAIL_FROM_ADDRESS) {
      console.error('📧 EMAIL_FROM_ADDRESS is not set in environment variables.');
      return NextResponse.json({ message: 'Server configuration error: Missing sender email address.' }, { status: 500 });
    }

    const toEmail = process.env.EMAIL_TO || "msg@tylerlundin.me";
    console.log('📧 Preparing to send email:', {
      from: process.env.EMAIL_FROM_ADDRESS,
      to: toEmail,
      subject: `New Contact Form Submission - ${service || 'General Inquiry'}`
    });

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM_ADDRESS,
      to: toEmail,
      replyTo: email,
      subject: `New Contact Form Submission - ${service || 'General Inquiry'}`,
      html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email} (Reply to this address)</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Service Interested In:</strong> ${service || 'Not specified'}</p>
        <p><strong>Project Timeline:</strong> ${projectTimeline || 'Not specified'}</p>
        <p><strong>Preferred Contact Method:</strong> ${preferredContact || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    if (error) {
      console.error('📧 Resend error:', error);
      return NextResponse.json({ message: 'Error sending email', error: error.message }, { status: 500 });
    }

    console.log('📧 Resend response:', data);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error: unknown) {
    console.error('📧 Error sending email:', error);
    let errorMessage = 'Internal Server Error';
    
    if (error && typeof error === 'object' && 'message' in error) {
      errorMessage = error.message as string;
    }
    
    return NextResponse.json({ 
      message: 'Error sending email', 
      error: errorMessage
    }, { status: 500 });
  }
} 