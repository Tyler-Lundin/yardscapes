import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  console.log('📧 Contact form API route called (Resend)');
  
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

    // Ensure all required fields are present
    if (!name || !email || !message) {
      console.error('📧 Missing required fields:', { name: !!name, email: !!email, message: !!message });
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    // Check for Resend API key
    if (!process.env.RESEND_API_KEY) {
      console.error('📧 RESEND_API_KEY is not set in environment variables.');
      return NextResponse.json({ message: 'Server configuration error: Missing Resend API key.' }, { status: 500 });
    }

    const toEmail = process.env.EMAIL_TO || "msg@tylerlundin.me";
    
    console.log('📧 Preparing to send email via Resend:', {
      from: `YardScapes <${process.env.EMAIL_FROM_ADDRESS || 'onboarding@resend.dev'}>`,
      to: toEmail,
      subject: `New Contact Form Submission - ${service || 'General Inquiry'}`
    });

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: `YardScapes <${process.env.EMAIL_FROM_ADDRESS || 'onboarding@resend.dev'}>`,
        to: [toEmail],
        reply_to: email,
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
      }),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('📧 Email sent successfully via Resend:', data);
      return NextResponse.json({ message: 'Email sent successfully', id: data.id }, { status: 200 });
    } else {
      console.error('📧 Resend error:', data);
      return NextResponse.json({ 
        message: 'Error sending email', 
        error: data.message || 'Unknown error'
      }, { status: response.status });
    }
    
  } catch (error: unknown) {
    console.error('📧 Error sending email:', error);
    return NextResponse.json({ 
      message: 'Error sending email', 
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
} 