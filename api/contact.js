// Vercel Serverless Function: verifies optional Turnstile token and sends email via Resend.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Format request tidak valid." });
    }
  }

  const { name, email, message, _honey, turnstileToken } = body || {};

  // Silently accept bot submissions caught by the honeypot field.
  if (_honey) {
    return res.status(200).json({ success: true });
  }

  const cleanName = String(name || "").trim().slice(0, 120);
  const cleanEmail = String(email || "").trim().slice(0, 254);
  const cleanMessage = String(message || "").trim().slice(0, 5000);

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res
      .status(400)
      .json({ error: "Mohon lengkapi semua kolom inputan." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: "Format email tidak valid." });
  }

  const turnstileSecret = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!turnstileToken) {
      return res
        .status(400)
        .json({ error: "Harap selesaikan verifikasi keamanan terlebih dahulu." });
    }

    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken,
        }),
      },
    );
    const verifyData = await verifyRes.json();
    if (!verifyData.success) {
      return res
        .status(400)
        .json({ error: "Verifikasi keamanan gagal. Silakan muat ulang dan coba lagi." });
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error("Missing RESEND_API_KEY environment variable.");
    return res
      .status(500)
      .json({ error: "Konfigurasi email server belum lengkap." });
  }

  const targetEmail =
    process.env.CONTACT_EMAIL ||
    process.env.VITE_CONTACT_EMAIL ||
    "gungwiyana@gmail.com";
  const safeSubjectName = cleanName.replace(/[\r\n]+/g, " ");

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.RESEND_FROM_EMAIL ||
          "Portfolio Oka Wiyana <onboarding@resend.dev>",
        to: [targetEmail],
        reply_to: cleanEmail,
        subject: `Pesan Baru dari Portfolio: ${safeSubjectName}`,
        text: `Nama: ${cleanName}\nEmail: ${cleanEmail}\n\nPesan:\n${cleanMessage}`,
      }),
    });

    const data = await resendRes.json().catch(() => ({}));
    if (!resendRes.ok) {
      console.error("Resend API error:", resendRes.status, data);
      return res
        .status(502)
        .json({ error: "Gagal mengirim email. Silakan coba lagi nanti." });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Error calling Resend API:", err);
    return res
      .status(502)
      .json({ error: "Terjadi kesalahan koneksi ke layanan email." });
  }
}
