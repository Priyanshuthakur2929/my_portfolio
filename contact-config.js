/**
 * Contact form delivery via FormSubmit (https://formsubmit.co)
 * Messages are forwarded to RECIPIENT_EMAIL.
 *
 * First-time setup: FormSubmit sends a confirmation link to your inbox.
 * Click it once — after that, all portfolio submissions arrive normally.
 */
const CONTACT_RECIPIENT_EMAIL = 'thakur2924@gmail.com';
const CONTACT_FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_RECIPIENT_EMAIL}`;

async function submitContactForm({ name, email, subject, message, honeypot = '' }) {
  if (honeypot && honeypot.trim()) {
    return { success: true };
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedSubject = subject.trim();
  const trimmedMessage = message.trim();

  const response = await fetch(CONTACT_FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'New portfolio message',
      message: trimmedMessage,
      _subject: trimmedSubject
        ? `Portfolio: ${trimmedSubject}`
        : `Portfolio message from ${trimmedName}`,
      _replyto: trimmedEmail,
      _template: 'table',
      _captcha: 'false',
    }),
  });

  let data = {};
  try {
    data = await response.json();
  } catch (_) {
    throw new Error('Unexpected response from mail service.');
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Failed to send message. Please try again.');
  }

  return data;
}

if (typeof window !== 'undefined') {
  window.CONTACT_RECIPIENT_EMAIL = CONTACT_RECIPIENT_EMAIL;
  window.CONTACT_FORM_ENDPOINT = CONTACT_FORM_ENDPOINT;
  window.submitContactForm = submitContactForm;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CONTACT_RECIPIENT_EMAIL, CONTACT_FORM_ENDPOINT, submitContactForm };
}
