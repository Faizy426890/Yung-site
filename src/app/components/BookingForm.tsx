"use client"

import { useMemo } from "react"
import { Send, Calendar, Clock as ClockIcon } from "lucide-react"
import { kronaOne, dmSans } from "@/lib/fonts"

type Props = {
  onSubmit: (formData: FormData) => void | Promise<void>
  isSubmitting: boolean
}

const EVENT_TYPES = [
  "Concert / Live Show",
  "Festival",
  "Club / Nightlife",
  "Private Event",
  "Corporate Event",
  "College / University",
  "Wedding",
  "Collaboration / Feature",
  "Media / Interview",
  "Other",
]

const BUDGETS = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Let's discuss",
]

const LENGTHS = ["15 minutes", "30 minutes", "45 minutes", "60 minutes", "90+ minutes", "Not sure yet"]

const fieldBase =
  "w-full h-14 sm:h-[60px] rounded-2xl bg-[#100c22]/80 border border-[#2a2350] px-5 sm:px-6 text-base sm:text-[17px] text-white placeholder:text-[#8f86c4] outline-none transition-all duration-200 hover:border-[#3b3270] focus:border-[#8b5cf6] focus:ring-4 focus:ring-[#8b5cf6]/15"

const labelBase = `${kronaOne.className} block text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#a49bdb] mb-3`

function Select({ name, placeholder, options, required }: { name: string; placeholder: string; options: string[]; required?: boolean }) {
  return (
    <div className="relative">
      <select
        name={name}
        required={required}
        defaultValue=""
        className={`${fieldBase} appearance-none pr-12 cursor-pointer invalid:text-[#8f86c4]`}
      >
        <option value="" disabled className="bg-[#100c22] text-[#8f86c4]">
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#100c22] text-white">
            {o}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-5 sm:right-6 top-1/2 -translate-y-1/2 text-[#8b7fe0] text-sm">▼</span>
    </div>
  )
}

function PickerInput({ type, name, required, min, icon }: { type: "date" | "time"; name: string; required?: boolean; min?: string; icon: React.ReactNode }) {
  return (
    <div className="relative">
      <input
        type={type}
        name={name}
        required={required}
        min={min}
        onClick={(e) => {
          // Open native picker when clicking anywhere in the field (supported browsers)
          try {
            ;(e.currentTarget as HTMLInputElement).showPicker?.()
          } catch {}
        }}
        className={`${fieldBase} booking-picker cursor-pointer [color-scheme:dark] pr-12`}
      />
      <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#8b7fe0]">{icon}</span>
    </div>
  )
}

export default function BookingForm({ onSubmit, isSubmitting }: Props) {
  const today = useMemo(() => {
    const d = new Date()
    const tz = d.getTimezoneOffset() * 60000
    return new Date(d.getTime() - tz).toISOString().slice(0, 10)
  }, [])

  return (
    <div
      className={`${dmSans.className} relative overflow-hidden rounded-[28px] border border-[#251f45] bg-gradient-to-b from-[#120e26] to-[#0d0a1c] p-6 sm:p-10 md:p-14 lg:p-16 shadow-2xl shadow-black/60`}
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#3b2a8a]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#5b1d3a]/20 blur-3xl" />

      <div className="relative z-10">
        <h3 className={`${kronaOne.className} text-2xl sm:text-3xl md:text-4xl text-white leading-tight`}>Performance Request</h3>
        <p className="mt-3 text-base sm:text-lg text-[#c9c3ee]">Fields marked * are required.</p>

        <form id="booking-form" action={onSubmit} className="mt-8 sm:mt-10 space-y-6">
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            <input name="name" required autoComplete="name" placeholder="Full Name *" aria-label="Full Name" className={fieldBase} />
            <input name="email" type="email" required autoComplete="email" placeholder="Email Address *" aria-label="Email Address" className={fieldBase} />
            <input name="phone" type="tel" autoComplete="tel" placeholder="Phone Number (Optional)" aria-label="Phone Number" className={fieldBase} />
            <input name="organization" autoComplete="organization" placeholder="Venue / Organization Name" aria-label="Venue / Organization Name" className={fieldBase} />
          </div>

          <div>
            <label className={labelBase}>Event Type *</label>
            <Select name="eventType" placeholder="Select event type" options={EVENT_TYPES} required />
          </div>

          <div className="flex items-center gap-6 pt-4">
            <h4 className={`${kronaOne.className} text-base sm:text-lg uppercase tracking-[0.08em] text-[#b9a6ff] whitespace-nowrap`}>
              Event Details
            </h4>
            <div className="h-px flex-1 bg-[#2a2350]" />
          </div>

          <div className="grid sm:grid-cols-3 gap-5 sm:gap-6">
            <div>
              <label className={labelBase}>Event Date *</label>
              <PickerInput type="date" name="eventDate" required min={today} icon={<Calendar className="h-5 w-5" />} />
            </div>
            <div>
              <label className={labelBase}>Start Time</label>
              <PickerInput type="time" name="startTime" icon={<ClockIcon className="h-5 w-5" />} />
            </div>
            <div>
              <label className={labelBase}>End Time</label>
              <PickerInput type="time" name="endTime" icon={<ClockIcon className="h-5 w-5" />} />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            <input name="city" required autoComplete="address-level2" placeholder="City *" aria-label="City" className={fieldBase} />
            <input name="state" required autoComplete="address-level1" placeholder="State *" aria-label="State" className={fieldBase} />
            <input name="venueName" placeholder="Venue Name" aria-label="Venue Name" className={fieldBase} />
            <input name="venueAddress" autoComplete="street-address" placeholder="Venue Address" aria-label="Venue Address" className={fieldBase} />
          </div>

          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            <div>
              <label className={labelBase}>Budget</label>
              <Select name="budget" placeholder="Select budget" options={BUDGETS} />
            </div>
            <div>
              <label className={labelBase}>Performance Length</label>
              <Select name="performanceLength" placeholder="Select length" options={LENGTHS} />
            </div>
          </div>

          <div>
            <label className={labelBase}>Additional Details</label>
            <textarea
              name="details"
              rows={4}
              placeholder="Anything else we should know? (Optional)"
              className={`${fieldBase} h-auto min-h-[120px] py-4 resize-y`}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`${kronaOne.className} group mt-2 flex w-full h-14 sm:h-[68px] items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-sm sm:text-lg uppercase tracking-[0.06em] text-white shadow-[0_10px_40px_-8px_rgba(139,92,246,0.6)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_14px_50px_-8px_rgba(139,92,246,0.8)] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed`}
          >
            {isSubmitting ? (
              <>
                <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                Send Booking Request
              </>
            )}
          </button>

          <p className="text-center text-sm sm:text-base text-[#8f86c4]">
            Or email directly at{" "}
            <a href="mailto:yungravvy17@yahoo.com" className="text-[#c4b5fd] hover:text-white transition-colors">
              yungravvy17@yahoo.com
            </a>
          </p>
        </form>
      </div>
    </div>
  )
}
