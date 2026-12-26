"use server"

import nodemailer from "nodemailer"

const SMTP_USER = process.env.EMAIL_USER || process.env.SMTP_USER || "faizytexh@gmail.com"
const SMTP_PASS = (process.env.EMAIL_PASSWORD || process.env.SMTP_PASS || "goqirhvsoaeizhww").replace(/\s+/g, "")
const BOOKING_TO = process.env.BOOKING_TO || "yungravvy17@yahoo.com"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: SMTP_USER, pass: SMTP_PASS },
})

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")

const get = (fd: FormData, key: string, max = 500) => String(fd.get(key) ?? "").trim().slice(0, max)

function fmtTime(t: string) {
  if (!t) return ""
  const [h, m] = t.split(":").map(Number)
  if (Number.isNaN(h)) return t
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`
}

function fmtDate(d: string) {
  const dt = new Date(`${d}T00:00:00`)
  return Number.isNaN(dt.getTime())
    ? d
    : dt.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
}

export async function sendContactEmail(formData: FormData) {
  try {
    // Honeypot: bots fill hidden fields; silently "succeed"
    if (get(formData, "company_website")) {
      return { success: true, message: "🎉 Booking request sent!" }
    }

    const data = {
      name: get(formData, "name", 120),
      email: get(formData, "email", 200),
      phone: get(formData, "phone", 40),
      organization: get(formData, "organization", 200),
      eventType: get(formData, "eventType", 100),
      eventDate: get(formData, "eventDate", 20),
      startTime: get(formData, "startTime", 10),
      endTime: get(formData, "endTime", 10),
      city: get(formData, "city", 100),
      state: get(formData, "state", 100),
      venueName: get(formData, "venueName", 200),
      venueAddress: get(formData, "venueAddress", 300),
      budget: get(formData, "budget", 60),
      performanceLength: get(formData, "performanceLength", 60),
      details: get(formData, "details", 5000),
    }

    const missing = (["name", "email", "eventType", "eventDate", "city", "state"] as const).filter((k) => !data[k])
    if (missing.length) {
      return { success: false, message: "Please fill in all required fields (*)." }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return { success: false, message: "Please enter a valid email address." }
    }

    const time =
      data.startTime || data.endTime
        ? `${fmtTime(data.startTime) || "TBD"} – ${fmtTime(data.endTime) || "TBD"}`
        : ""

    const rows: [string, string][] = [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Venue / Organization", data.organization],
      ["Event Type", data.eventType],
      ["Event Date", fmtDate(data.eventDate)],
      ["Time", time],
      ["Location", `${data.city}, ${data.state}`],
      ["Venue Name", data.venueName],
      ["Venue Address", data.venueAddress],
      ["Budget", data.budget],
      ["Performance Length", data.performanceLength],
    ]

    const rowsHtml = rows
      .filter(([, v]) => v)
      .map(
        ([k, v]) => `
        <tr>
          <td style="padding:12px 16px;color:#a49bdb;font-size:13px;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #2a2350;white-space:nowrap;vertical-align:top;">${k}</td>
          <td style="padding:12px 16px;color:#ffffff;font-size:15px;border-bottom:1px solid #2a2350;">${esc(v)}</td>
        </tr>`,
      )
      .join("")

    const detailsHtml = data.details
      ? `<div style="margin-top:24px;padding:20px;background:#100c22;border-left:4px solid #8b5cf6;border-radius:12px;">
           <div style="color:#a49bdb;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Additional Details</div>
           <div style="color:#fff;font-size:15px;line-height:1.6;white-space:pre-wrap;">${esc(data.details)}</div>
         </div>`
      : ""

    const html = `
      <div style="font-family:'Segoe UI',Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;background:#0d0a1c;border-radius:20px;overflow:hidden;border:1px solid #251f45;">
        <div style="background:linear-gradient(90deg,#8b5cf6,#7c3aed);padding:32px;text-align:center;">
          <h1 style="margin:0;color:#fff;font-size:26px;">🎤 New Performance Request</h1>
          <p style="margin:8px 0 0;color:rgba(255,255,255,.85);font-size:15px;">${esc(data.eventType)} · ${esc(fmtDate(data.eventDate))}</p>
        </div>
        <div style="padding:28px;">
          <table style="width:100%;border-collapse:collapse;">${rowsHtml}</table>
          ${detailsHtml}
          <div style="text-align:center;margin-top:28px;">
            <a href="mailto:${esc(data.email)}" style="display:inline-block;background:#8b5cf6;color:#fff;text-decoration:none;padding:14px 28px;border-radius:12px;font-weight:700;">Reply to ${esc(data.name)}</a>
          </div>
        </div>
      </div>`

    const text = rows
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .concat(data.details ? [`\nAdditional Details:\n${data.details}`] : [])
      .join("\n")

    await transporter.sendMail({
      from: `"Yung Booking" <${SMTP_USER}>`,
      to: BOOKING_TO,
      replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
      subject: `🎤 Booking Request: ${data.eventType} – ${data.city}, ${data.state} (${data.eventDate})`,
      html,
      text,
    })

    return {
      success: true,
      message: "🎉 Booking request sent! We'll get back to you within 12 hours.",
    }
  } catch (error) {
    console.error("Email sending error:", error)
    return {
      success: false,
      message: "❌ Failed to send request. Please try again or email us directly.",
    }
  }
}
