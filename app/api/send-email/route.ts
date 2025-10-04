// app/api/send-email/route.ts
// This is your secure backend API route

import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with your API key from environment variable
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body = await request.json();
    const { name, email, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Send email using Resend
    const data = await resend.emails.send({
      from: 'Support <onboarding@resend.dev>', // Replace with your verified domain
      to: ['hello@weels.ai'],
      replyTo: email, // User's email for easy replies
      subject: `Support Request from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2C4EEE; border-bottom: 2px solid #2C4EEE; padding-bottom: 10px;">
            New Support Request
          </h2>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;">
              <strong style="color: #333;">Name:</strong> 
              <span style="color: #666;">${name}</span>
            </p>
            <p style="margin: 10px 0;">
              <strong style="color: #333;">Email:</strong> 
              <span style="color: #666;">${email}</span>
            </p>
          </div>
          
          <div style="margin: 20px 0;">
            <strong style="color: #333;">Message:</strong>
            <div style="background-color: #fff; border-left: 4px solid #2C4EEE; padding: 15px; margin-top: 10px;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          
          <p style="color: #999; font-size: 12px; text-align: center;">
            Submitted on: ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    });

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Email sent successfully',
        id: data 
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('Email sending error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to send email',
        details: error.message 
      },
      { status: 500 }
    );
  }
}