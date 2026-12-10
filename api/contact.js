const CONTACT_EMAIL = "vpatel914235@gmail.com";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const hasProvider = Boolean(process.env.RESEND_API_KEY || process.env.WEB3FORMS_ACCESS_KEY);

  if (req.method === "GET") {
    return res.status(200).json({ configured: hasProvider });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "Name, email, and message are required." });
  }

  const mailSubject = subject?.trim() || `Portfolio Message from ${name}`;

  // Option 1: Web3Forms (fast API, high inbox deliverability)
  if (process.env.WEB3FORMS_ACCESS_KEY) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email,
          subject: mailSubject,
          message,
          from_name: "Vishal Portfolio Contact",
          replyto: email,
        }),
      });
      const w3Data = await w3Res.json();
      if (w3Res.ok && w3Data?.success) {
        return res.status(200).json({ success: true, provider: "web3forms" });
      }
    } catch {
      // fall through
    }
  }

  // Option 2: Resend API
  if (process.env.RESEND_API_KEY) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [CONTACT_EMAIL],
          reply_to: email,
          subject: mailSubject,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return res.status(200).json({ success: true, provider: "resend" });
      }
    } catch {
      // fall through
    }
  }

  return res.status(503).json({
    success: false,
    error: "Server email provider not configured",
  });
}
