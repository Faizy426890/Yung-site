import { GeistSans } from "geist/font/sans"
import { Italianno } from "next/font/google"

export const geistSans = GeistSans

export const italianno = Italianno({
  weight: "400",
  variable: "--font-italianno",
  subsets: ["latin"],
})

import { Krona_One, DM_Sans } from "next/font/google"

export const kronaOne = Krona_One({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
})

export const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
})
