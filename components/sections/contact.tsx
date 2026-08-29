"use client"

import { type FormEvent, useState } from "react"
import { CheckCircle2, Loader2, Mail } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/icons/social"
import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/content/site"

type FormStatus = "idle" | "submitting" | "success" | "error"

interface ContactFormState {
  name: string
  email: string
  message: string
}

interface ContactApiResponse {
  success?: boolean
  message?: string
  error?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm({ name, email, message }: ContactFormState) {
  if (!name.trim()) return "Name is required."
  if (name.trim().length > 100) return "Name must be 100 characters or fewer."
  if (!email.trim()) return "Email is required."
  if (!emailPattern.test(email.trim())) return "Enter a valid email address."
  if (email.trim().length > 254) return "Email is too long."
  if (!message.trim()) return "Message is required."
  if (message.trim().length > 5000) return "Message must be 5000 characters or fewer."
  return null
}

export function Contact() {
  const { linkedinUrl, githubUrl, bookingUrl } = site.contact
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    message: "",
  })
  const [status, setStatus] = useState<FormStatus>("idle")
  const [feedback, setFeedback] = useState("")

  function updateField(field: keyof ContactFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    if (status === "error") {
      setStatus("idle")
      setFeedback("")
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationError = validateForm(form)
    if (validationError) {
      setStatus("error")
      setFeedback(validationError)
      return
    }

    setStatus("submitting")
    setFeedback("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      })

      let data: ContactApiResponse = {}
      try {
        data = (await response.json()) as ContactApiResponse
      } catch {
        data = {}
      }

      if (!response.ok || !data.success) {
        setStatus("error")
        setFeedback(
          data.error ??
            "Something went wrong while sending your message. Please try again."
        )
        return
      }

      setStatus("success")
      setFeedback(data.message ?? "Your message was sent successfully.")
      setForm({ name: "", email: "", message: "" })
    } catch {
      setStatus("error")
      setFeedback(
        "Network error. Check your connection and try again."
      )
    }
  }

  const isSubmitting = status === "submitting"
  const showError = status === "error"
  const showSuccess = status === "success"

  return (
    <Section id="contact" className="bg-secondary/60">
      <SectionHeading
        eyebrow="Contact"
        title={site.contact.heading}
        description={site.contact.invite}
      />
      <Reveal>
        <div className="mx-auto max-w-xl">
          <p className="text-center leading-relaxed text-muted-foreground">
            {site.contact.closing}
          </p>

          <form
            className="mt-8 space-y-4 text-left"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                disabled={isSubmitting}
                aria-invalid={showError && !form.name.trim()}
                aria-describedby={showError ? "contact-form-feedback" : undefined}
                placeholder="Your name"
                onChange={(event) => updateField("name", event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={form.email}
                disabled={isSubmitting}
                aria-invalid={showError && !emailPattern.test(form.email.trim())}
                aria-describedby={showError ? "contact-form-feedback" : undefined}
                placeholder="you@example.com"
                onChange={(event) => updateField("email", event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={form.message}
                disabled={isSubmitting}
                aria-invalid={showError && !form.message.trim()}
                aria-describedby={showError ? "contact-form-feedback" : undefined}
                placeholder="Tell me about your project, internship, or collaboration idea."
                onChange={(event) => updateField("message", event.target.value)}
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Mail aria-hidden="true" />
                    Send message
                  </>
                )}
              </Button>
            </div>

            <div
              id="contact-form-feedback"
              role="status"
              aria-live="polite"
              className="min-h-6 text-sm"
            >
              {showSuccess ? (
                <p className="flex items-start gap-2 text-accent">
                  <CheckCircle2 className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              ) : null}
              {showError ? (
                <p className="text-destructive">{feedback}</p>
              ) : null}
            </div>
          </form>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {bookingUrl ? (
              <Button asChild size="lg" variant="outline">
                <a href={bookingUrl} target="_blank" rel="noreferrer">
                  Book a conversation
                </a>
              </Button>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            ) : (
              <span className="text-sm text-muted-foreground">
                LinkedIn coming soon
              </span>
            )}
            {githubUrl ? (
              <a
                href={githubUrl}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon />
                GitHub
              </a>
            ) : (
              <span className="text-sm text-muted-foreground">
                GitHub coming soon
              </span>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
