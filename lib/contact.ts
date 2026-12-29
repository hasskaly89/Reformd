/**
 * Contact form email, sent through Resend (https://resend.com).
 *
 * Vercel env (Production):
 *   RESEND_API_KEY   the Resend API key. The form only shows on /contact when it is set.
 *   RESEND_FROM      optional sender, default "Reformd Pilates website <website@reformdpilates.com.au>".
 *                    Its domain must be verified in Resend (DNS records the owner adds).
 * Each message goes to the chosen studio's email (lib/constants.ts), with the
 * visitor's email as reply-to, so the team just hits Reply.
 */
export const contactFormEnabled = () => !!process.env.RESEND_API_KEY;

export const CONTACT_FROM = process.env.RESEND_FROM || "Reformd Pilates website <website@reformdpilates.com.au>";

export async function sendContactEmail(msg: { to: string; replyTo: string; subject: string; text: string }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: CONTACT_FROM, to: [msg.to], reply_to: msg.replyTo, subject: msg.subject, text: msg.text }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}
