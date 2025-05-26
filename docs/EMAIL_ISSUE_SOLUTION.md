# Email Not Sending - Issue & Solutions

## The Problem
Your emails are showing as "sent" in the logs but not actually being delivered because:
1. Your sender email (`msg@tylerlundin.me`) is marked as **"Inactive"** in Mailjet
2. Mailjet accepts the API request but doesn't actually send emails from inactive senders
3. This is why you see no emails in Mailjet dashboard or your inbox

## Solution 1: Fix Mailjet (Activate Your Sender)

1. **Log into Mailjet**: https://app.mailjet.com/
2. Go to **Account Settings** → **Senders & Domains**
3. Find `msg@tylerlundin.me` in the list
4. Click on it and follow the verification process:
   - Mailjet will send a verification email
   - Click the link in that email
   - The status should change from "Inactive" to "Active"
5. Once verified, your emails will start sending

## Solution 2: Switch to Resend (Easier for New Projects)

I've created an alternative API route using Resend. To use it:

### Step 1: Get Resend API Key
1. Sign up at https://resend.com/ (free tier includes 100 emails/day)
2. Get your API key from the dashboard

### Step 2: Update Environment Variables
Add to your `.env.local`:
```bash
RESEND_API_KEY=re_xxxxxxxxxxxxx
EMAIL_TO=msg@tylerlundin.me
```

### Step 3: Update Contact Form
Change the API endpoint in `src/components/home/Contact.tsx`:

```typescript
// Change this line:
const response = await fetch('/api/contact', {
// To:
const response = await fetch('/api/contact-resend', {
```

### Step 4: Deploy Environment Variables
For Cloudflare Pages:
1. Go to your project settings
2. Add `RESEND_API_KEY` environment variable
3. Redeploy

## Solution 3: Use a Different Sender Email

If you have a domain with email already set up (like `@yardscapes.com`):
1. Use that email as your `EMAIL_FROM_ADDRESS`
2. Verify it in Mailjet
3. Update your `.env.local`

## Quick Test

To verify emails are working after fixing:
```bash
# Test with curl
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "Test message",
    "phone": "555-1234"
  }'
```

## Why This Happened

- Mailjet requires sender verification to prevent spam
- The "success" response only means the API accepted the request, not that the email was delivered
- This is a common issue with transactional email services

## Recommendation

For a landscaping business website, I recommend:
1. **Use Resend** - It's simpler and works well with Cloudflare
2. **Get a domain email** - Use something like `contact@yardscapes.com` as your sender
3. **Test thoroughly** - Always check that emails arrive in your inbox before going live 