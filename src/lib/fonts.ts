// Fonts are self-hosted (src/fonts) so builds never depend on fetching from
// Google Fonts, which intermittently breaks `next/font/google` on Vercel.
import { GeistSans } from "geist/font/sans"
import localFont from "next/font/local"

export const geistSans = GeistSans

export const italianno = localFont({
  src: "../fonts/Italianno.woff2",
  weight: "400",
  variable: "--font-italianno",
  display: "swap",
})

export const kronaOne = localFont({
  src: "../fonts/KronaOne.woff2",
  weight: "400",
  display: "swap",
})

// Variable fonts: one file covers the full weight range.
export const dmSans = localFont({
  src: "../fonts/DMSans.woff2",
  weight: "100 1000",
  display: "swap",
})

export const unbounded = localFont({
  src: "../fonts/Unbounded.woff2",
  weight: "200 900",
  display: "swap",
})

export const mrsSaintDelafield = localFont({
  src: "../fonts/MrsSaintDelafield.woff2",
  weight: "400",
  display: "swap",
})
