Google Apps Script — Contact form webhook
=======================================

This folder contains a tiny Google Apps Script (`Code.gs`) that accepts POST requests
and forwards the payload as an email using your Google account (the account that
deploys the script).

How to deploy
1. Open https://script.google.com and create a new project.
2. Replace the contents of `Code.gs` with the file from this repo (or copy/paste).
3. Click Deploy → New deployment.
   - Select "Web app".
   - Execute as: "Me".
   - Who has access: "Anyone" or "Anyone with the link" (choose based on your security needs).
4. Click Deploy and authorize the script to use Gmail (you will need to allow Gmail scopes).
5. Copy the Web App URL.

Set environment variable
------------------------
In your local project root create a `.env.local` file (not committed to git) and add:

VITE_CONTACT_ENDPOINT=https://script.google.com/macros/s/XXXXXXXXXXXXXXXX/exec

Replace the URL with your deployed Web App URL. Restart your dev server after adding the env var.

Notes and security
------------------
- The email will be sent from the Google account that deployed the script.
- If you want to restrict calls, add a simple secret token in the script and include it in the POST payload (modify both script and frontend).
- For production, consider deploying the script with restricted access or using a serverless function with authenticated access.

Optional: require a secret token (recommended)
---------------------------------------------
If you want the webhook to accept requests only from your frontend, set a secret token as a Script Property and configure your frontend to send the secret with each POST.

1) In the Apps Script editor add and run `setContactSecret('YOUR_SECRET_HERE')` once:

   - Open `Code.gs` in the editor.
   - Add a call to `setContactSecret('my-secret-123')` temporarily or run it from the console.
   - After the property is set, remove the temporary call (or leave the helper function alone).

2) In your frontend project add the same secret to `.env.local`:

VITE_CONTACT_ENDPOINT=https://script.google.com/macros/s/XXXXXXXXXXXXXXXX/exec
VITE_CONTACT_SECRET=my-secret-123

3) Restart your dev server. The frontend will include `secret` in the POST payload and the Apps Script will validate it.

If the secret does not match, the webhook returns an error and the message will not be sent.
