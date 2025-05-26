# Email Setup Guide for YardScapes Contact Form

## Overview
The contact form uses Mailjet to send emails. This guide will help you set up the email functionality properly.

## Required Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
# Mailjet API Configuration
MJ_APIKEY_PUBLIC=your_mailjet_public_key_here
MJ_APIKEY_PRIVATE=your_mailjet_private_key_here

# Email Configuration
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
EMAIL_TO=your-email@example.com
```

## Step 1: Set up Mailjet Account

1. Sign up for a free Mailjet account at https://www.mailjet.com/
2. Go to https://app.mailjet.com/account/apikeys
3. Copy your API Key (this is your `MJ_APIKEY_PUBLIC`)
4. Copy your Secret Key (this is your `MJ_APIKEY_PRIVATE`)

## Step 2: Verify Your Sender Email

1. In Mailjet dashboard, go to "Senders & Domains"
2. Add and verify the email address you want to use as `EMAIL_FROM_ADDRESS`
3. This MUST be a verified email address or emails won't send

## Step 3: Configure Environment Variables

### For Local Development:
Create `.env.local` file in your project root:
```bash
MJ_APIKEY_PUBLIC=abc123...
MJ_APIKEY_PRIVATE=xyz789...
EMAIL_FROM_ADDRESS=noreply@yardscapes.com
EMAIL_TO=owner@yardscapes.com
```

### For Vercel Deployment:
1. Go to your Vercel project dashboard
2. Go to Settings → Environment Variables
3. Add each variable:
   - `MJ_APIKEY_PUBLIC`
   - `MJ_APIKEY_PRIVATE`
   - `EMAIL_FROM_ADDRESS`
   - `EMAIL_TO`

### For Cloudflare Pages:
1. Go to your Cloudflare Pages project
2. Go to Settings → Environment variables
3. Add the same variables as above

## Debugging Tips

1. **Check Server Logs**: The updated API route now includes detailed logging. Check your server logs for messages starting with 📧

2. **Test Locally First**: Run `npm run dev` and test the form locally. Check the terminal for log output.

3. **Common Issues**:
   - **"Missing Mailjet API keys"**: Environment variables aren't loaded. Check your `.env.local` file.
   - **"Missing sender email address"**: `EMAIL_FROM_ADDRESS` is not set.
   - **Emails not arriving**: Check if sender email is verified in Mailjet.
   - **401 Unauthorized**: API keys are incorrect.

4. **Verify Environment Variables are Loaded**:
   ```bash
   # Add this to your package.json scripts to test
   "test-env": "node -e \"console.log({MJ_PUBLIC: !!process.env.MJ_APIKEY_PUBLIC, MJ_PRIVATE: !!process.env.MJ_APIKEY_PRIVATE, FROM: process.env.EMAIL_FROM_ADDRESS, TO: process.env.EMAIL_TO})\""
   ```

5. **Check Mailjet Dashboard**:
   - Go to https://app.mailjet.com/stats
   - Check if emails are being sent/blocked/bounced

## Testing the Contact Form

1. Start your development server: `npm run dev`
2. Open browser console (F12)
3. Submit a test contact form
4. Check:
   - Browser console for any errors
   - Network tab to see if `/api/contact` returns 200 or error
   - Server terminal for detailed logs
   - Mailjet dashboard for sent emails

## Alternative: Using Resend (if Mailjet isn't working)

If you prefer, you can switch to Resend:

1. Sign up at https://resend.com/
2. Get your API key
3. Update the contact route to use Resend instead
4. Update environment variable to `RESEND_API_KEY`

Would you like me to implement the Resend alternative? 