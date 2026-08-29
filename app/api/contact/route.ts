import { NextResponse } from "next/server"
import { Resend } from "resend"

import { site } from "@/content/site"

const RESEND_TEST_SENDER = "Portfolio Contact <onboarding@resend.dev>"
const RECIPIENT_EMAIL = site.contact.email

interface ContactPayload {
  name: string
  email: string
  message: string
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function validateContactPayload(
  body: unknown
): { ok: true; data: ContactPayload } | { ok: false; error: string } {
  if (!body || typeof body !== "object")
    return { ok: false, error: "Invalid request body." }

  const record = body as Record<string, unknown>
  const name = record.name
  const email = record.email
  const message = record.message

  if (typeof name !== "string" || !name.trim())
    return { ok: false, error: "Name is required." }

  const trimmedName = name.trim()
  if (trimmedName.length > 100)
    return { ok: false, error: "Name must be 100 characters or fewer." }

  if (typeof email !== "string" || !email.trim())
    return { ok: false, error: "Email is required." }

  const trimmedEmail = email.trim()
  if (!isValidEmail(trimmedEmail))
    return { ok: false, error: "Enter a valid email address." }

  if (trimmedEmail.length > 254)
    return { ok: false, error: "Email is too long." }

  if (typeof message !== "string" || !message.trim())
    return { ok: false, error: "Message is required." }

  const trimmedMessage = message.trim()
  if (trimmedMessage.length > 5000)
    return { ok: false, error: "Message must be 5000 characters or fewer." }

  return {
    ok: true,
    data: {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    },
  }
}

export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON body." },
      { status: 400 }
    )
  }

  const validation = validateContactPayload(body)
  if (!validation.ok)
    return NextResponse.json(
      { success: false, error: validation.error },
      { status: 400 }
    )

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey)
    return NextResponse.json(
      {
        success: false,
        error: "Email service is not configured. Please try again later.",
      },
      { status: 500 }
    )

  const { name, email, message } = validation.data
  const resend = new Resend(apiKey)

  const html = `
    <h2>New portfolio contact message</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
  `

  const text = `New portfolio contact message\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`

  try {
    const { data, error } = await resend.emails.send({
      from: RESEND_TEST_SENDER,
      to: [RECIPIENT_EMAIL],
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      html,
      text,
    })

    if (error)
      return NextResponse.json(
        { success: false, error: "Unable to send your message. Please try again." },
        { status: 502 }
      )

    return NextResponse.json({
      success: true,
      message: "Your message was sent successfully.",
      id: data?.id,
    })
  } catch {
    return NextResponse.json(
      { success: false, error: "Unable to send your message. Please try again." },
      { status: 500 }
    )
  }
}
