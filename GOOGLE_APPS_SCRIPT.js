// Instructions:
// 1. Create a new Google Sheet.
// 2. Go to Extensions > Apps Script.
// 3. Paste this code.
// 4. Admin email is automatically set to your email.
// 5. Deploy as Web App (Execute as: Me, Access: Anyone).
// 6. Copy the Web App URL and set it as VITE_GOOGLE_APPS_SCRIPT_URL in your environment.

const ADMIN_EMAIL = 'kishanmistry2001.05@gmail.com'; 

function doPost(e) {
  try {
    if (!e) {
      throw new Error('Event object is undefined. This script must be triggered via a POST request.');
    }

    // Fallback logic to handle both JSON and Form parameters
    let data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (jsonErr) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }

    if (!data || !data.email) {
      throw new Error('Required lead data (email) is missing.');
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];
    
    // Append Data
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString(),
      data.name || 'N/A',
      data.mobile || 'N/A',
      data.email || 'N/A',
      data.qualification || 'N/A',
      data.status || 'N/A',
      data.source || 'N/A',
      data.message || 'N/A',
      data.utm_source || '',
      data.utm_medium || '',
      data.utm_campaign || ''
    ]);
    
    // Send Admin Notification
    try {
      MailApp.sendEmail({
        to: ADMIN_EMAIL,
        subject: `[Logam Lead] New Enquiry: ${data.name}`,
        body: `
          A new lead has been captured for Logam Digital.

          --- LEAD DETAILS ---
          Name: ${data.name}
          Mobile: ${data.mobile}
          Email: ${data.email}
          Qualification: ${data.qualification}
          Status: ${data.status}
          Source: ${data.source}
          Message: ${data.message}

          --- ANALYTICS ---
          UTM Source: ${data.utm_source || 'N/A'}
          UTM Medium: ${data.utm_medium || 'N/A'}
          UTM Campaign: ${data.utm_campaign || 'N/A'}
          Timestamp: ${data.timestamp || new Date().toLocaleString()}

          See full records: ${ss.getUrl()}
        `
      });
    } catch (mailErr) {
      console.error('Admin email failed:', mailErr);
    }
    
    // Send Auto-reply to User
    try {
      const firstName = data.name.split(' ')[0];
      MailApp.sendEmail({
        to: data.email,
        subject: `Enquiry Received: Craft Your Digital Future with Logam Digital`,
        body: `
          Hi ${firstName},

          Thank you for reaching out to Logam Digital! 

          We've successfully received your enquiry regarding: ${data.qualification}. 
          Our career counselor will reach out to you within the next 24 hours to discuss the next steps in your journey.

          Stay tuned!

          Best Regards,
          The Logam Digital Team
        `
      });
    } catch (userMailErr) {
      console.error('User auto-reply failed:', userMailErr);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    console.error('Error:', err);
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
