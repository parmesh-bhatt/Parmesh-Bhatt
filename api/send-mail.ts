import type { VercelRequest, VercelResponse } from "@vercel/node"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Credentials", "true")
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT")
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  )

  if (req.method === "OPTIONS") {
    return res.status(200).end()
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const { email, name, subject, message } = req.body

  if (!email || !name || !message) {
    return res.status(400).json({ error: "Name, email, and message are required" })
  }

  try {
    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    })

    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <noreply@parmeshbhatt.com>",
      to: ["contact@parmeshbhatt.com"],
      replyTo: email,
      subject: `New Portfolio Message: ${subject || "General Inquiry"}`,
      template: {
        id: process.env.TEMPLATE_ID!,
        variables: { name, email, subject: subject || "General Inquiry", submittedAt, message },
      },
    })

    if (error) {
      console.error("Resend failed:", error)
      return res.status(400).json({ error: error.message })
    }

    return res.status(200).json({ success: true, id: data?.id })
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))
    console.error("Mail sending failed:", err)
    return res.status(500).json({ error: err.message || "Failed to send email" })
  }
}
