/**
 * Simple Google Apps Script webhook to forward contact form POSTs to Gmail.
 *
 * Usage:
 * - Deploy as Web App (Deploy > New deployment > Web app)
 * - Execute as: Me
 * - Who has access: Anyone (or Anyone with link)
 * - Copy the Web App URL and set it as VITE_CONTACT_ENDPOINT in your .env.local
 */

function doPost(e) {
  try {
    var payload = e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    var to = payload.to || 'secondloop.bratislava@gmail.com';
    var subject = payload.subject || 'Správa z webu';
    var body = 'Meno: ' + (payload.name || '') + '\nEmail: ' + (payload.email || '') + '\n\n' + (payload.message || '');
    var htmlBody = '<p><strong>Meno:</strong> ' + (payload.name || '') + '</p>' +
             '<p><strong>Email:</strong> ' + (payload.email || '') + '</p>' +
             '<p><strong>Správa:</strong></p><pre style="white-space:pre-wrap;">' + (payload.message || '') + '</pre>';

    // Optional secret validation: set CONTACT_SECRET in Script Properties to require a secret in the payload
    try {
      var secretProp = PropertiesService.getScriptProperties().getProperty('CONTACT_SECRET');
      if (secretProp && payload.secret !== secretProp) {
        return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Invalid secret' })).setMimeType(ContentService.MimeType.JSON);
      }
    } catch (e) {
      // ignore properties errors
    }

    GmailApp.sendEmail(to, subject, body, {
      replyTo: payload.email || '',
      name: 'SecondLoop Web',
      htmlBody: htmlBody
    });

    // Send confirmation to the visitor if email is provided
    if (payload.email) {
      var confirmSubject = 'Potvrdenie: Vaša správa bola odoslaná';
      var confirmBody = 'Ďakujeme za správu. Odpovieme čo najskôr.\n\nKópia vašej správy:\n' + (payload.message || '');
      var confirmHtml = '<p>Ďakujeme za správu. Odpovieme čo najskôr.</p>' +
                        '<p><strong>Kópia vašej správy:</strong></p><pre style="white-space:pre-wrap;">' + (payload.message || '') + '</pre>';
      GmailApp.sendEmail(payload.email, confirmSubject, confirmBody, {
        replyTo: to,
        name: 'SecondLoop',
        htmlBody: confirmHtml
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Optional helper: run once in the Apps Script editor to set a secret used by the webhook.
 * Example: setContactSecret('my-super-secret-123')
 */
function setContactSecret(secret) {
  PropertiesService.getScriptProperties().setProperty('CONTACT_SECRET', secret);
}
