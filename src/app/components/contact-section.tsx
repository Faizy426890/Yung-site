"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, Clock, Crown, Diamond, Mic } from "lucide-react"
import BookingForm from "./BookingForm"
import { sendContactEmail } from "@/lib/sendMail"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true)
    try {
      const result = await sendContactEmail(formData)
      if (result.success) {
        toast.success(result.message, {
          position: "top-right",
          autoClose: 6000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          style: {
            background: "linear-gradient(135deg, #9333EA 0%, #6B21A8 100%)",
            color: "#fff",
            fontWeight: "700",
            border: "1px solid rgba(147, 51, 234, 0.3)",
          },
        })
        const form = document.getElementById("booking-form") as HTMLFormElement
        if (form) form.reset()
      } else {
        toast.error(result.message, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          style: {
            background: "linear-gradient(135deg, #754999 0%, #23084b 100%)",
            color: "white",
            fontWeight: "600",
            border: "1px solid rgba(116, 67, 155, 0.3)",
          },
        })
      }
    } catch (error) {
      toast.error("❌ Something went wrong. Please try again.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const floatingVariants = {
    animate: {
      y: [-5, 5, -5],
      transition: {
        duration: 4,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  return (
    <>
      <section
        id="contact"
        className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12 bg-gradient-to-br from-black via-slate-950 to-black overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/6 w-64 sm:w-80 md:w-96 lg:w-[400px] h-64 sm:h-80 md:h-96 lg:h-[400px] bg-purple-950 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-1/4 left-1/6 w-48 sm:w-64 md:w-80 lg:w-[300px] h-48 sm:h-64 md:h-80 lg:h-[300px] bg-purple-950 rounded-full blur-3xl opacity-30" /> 
          <div className="absolute top-1/4 righ-1/6 w-48 sm:w-64 md:w-80 lg:w-[300px] h-48 sm:h-64 md:h-80 lg:h-[300px] bg-purple-950 rounded-full blur-3xl opacity-30" />


          {/* Floating Elements - Reduced for performance */}
          <motion.div
            className="absolute top-10 sm:top-16 md:top-20 left-4 sm:left-8 md:left-20 text-purple-900/80"
            variants={floatingVariants}
            animate="animate"
          >
            <Crown className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
          </motion.div>
          <motion.div
            className="absolute top-1/3 right-4 sm:right-8 md:right-20 text-purple-950"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
          >
            <Diamond className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />
          </motion.div>
          <motion.div
            className="absolute bottom-16 sm:bottom-24 md:bottom-32 left-1/4 text-purple-950"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 2 }}
          >
            <Mic className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
          </motion.div>

          <div className="absolute inset-0 bg-[linear-gradient(rgba(88,28,135,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(88,28,135,0.01)_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:50px_50px] md:bg-[size:60px_60px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Responsive Header Section */}
          <motion.div
            className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div
              className="inline-flex items-center gap-2 sm:gap-3 md:gap-4 px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-full bg-black/40 backdrop-blur-xl border border-purple-500/15 mb-6 sm:mb-8 md:mb-10 shadow-lg shadow-purple-500/80"
              variants={itemVariants}
            >
              <div className="w-2 h-2 bg-purple-900/90 rounded-full animate-pulse" />
              <Crown className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-purple-400/70" />
              <span className="text-xs sm:text-sm font-bold text-purple-200/60 tracking-wider uppercase">
                Elite Collaboration
              </span>
              <Diamond className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-500/60" />
              <div className="w-2 h-2 bg-purple-600/60 rounded-full animate-pulse" />
            </motion.div>

            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6 sm:mb-8 md:mb-10 tracking-tight leading-none"
              variants={itemVariants}
            >
              <span className="text-white drop-shadow-2xl">Let's</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-200 to-purple-300 drop-shadow-2xl">
                Connect
              </span>
            </motion.h2>

            <motion.div className="max-w-4xl mx-auto px-4" variants={itemVariants}>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 leading-relaxed font-medium mb-4 sm:mb-6">
                Ready to create something{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-gray-200 font-bold">
                  legendary
                </span>
                ?
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
                Whether it's booking shows, collaborations, or business ventures – let's build something extraordinary
                together.
              </p>
            </motion.div>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-start">
            {/* Responsive Contact Info - Left Side */}
            <motion.div
              className="lg:col-span-2 space-y-6 sm:space-y-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
            >
              <motion.div
                className="group relative bg-black/50 backdrop-blur-2xl border border-purple-500/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 hover:border-purple-500/20 transition-all duration-500 shadow-2xl shadow-purple-500/5 hover:shadow-purple-500/15"
                variants={itemVariants}
                whileHover={{ scale: 1.01, y: -4 }}
              >
                <div className="absolute inset-0 bg-purple-500/5 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8 md:mb-10">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-black border border-purple-500/30 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all duration-500">
                      <Mail className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-1 sm:mb-2">
                        Elite Contact
                      </h3>
                      <p className="text-purple-300/70 font-semibold text-sm sm:text-base md:text-lg">
                        Professional Inquiries Only
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-black/40 border border-purple-500/10 backdrop-blur-xl hover:border-purple-500/20 transition-all duration-300 group/item hover:shadow-lg hover:shadow-purple-500/10">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-black border border-purple-500/25 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md shadow-purple-500/15 group-hover/item:shadow-purple-500/25 transition-all duration-300">
                        <Mail className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-purple-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-purple-300/60 text-xs sm:text-sm font-bold uppercase tracking-widest mb-1">
                          Direct Email
                        </p>
                        <p className="text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl break-all">
                          yungravvy17@yahoo.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-black/40 border border-purple-500/10 backdrop-blur-xl hover:border-purple-500/20 transition-all duration-300 group/item hover:shadow-lg hover:shadow-purple-500/10">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-black border border-purple-500/25 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md shadow-purple-500/15 group-hover/item:shadow-purple-500/25 transition-all duration-300">
                        <MapPin className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-purple-300/60 text-xs sm:text-sm font-bold uppercase tracking-widest mb-1">
                          Based In
                        </p>
                        <p className="text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl">
                          Detroit Michigan
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-black/40 border border-purple-500/10 backdrop-blur-xl hover:border-purple-500/20 transition-all duration-300 group/item hover:shadow-lg hover:shadow-purple-500/10">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-black border border-purple-500/25 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md shadow-purple-500/15 group-hover/item:shadow-purple-500/25 transition-all duration-300">
                        <Clock className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-purple-300/60 text-xs sm:text-sm font-bold uppercase tracking-widest mb-1">
                          Response Time
                        </p>
                        <p className="text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl">
                          Within 12 hours
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-black/40 backdrop-blur-2xl border border-purple-500/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg shadow-purple-500/5 hover:shadow-purple-500/15 transition-all duration-300"
                variants={itemVariants}
              >
                <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <Crown className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-400/70" />
                  <h4 className="text-lg sm:text-xl md:text-2xl font-black text-white">Premium Services</h4>
                </div>
                <ul className="space-y-3 sm:space-y-4 md:space-y-5">
                  {[
                    {
                      icon: "🎤",
                      text: "Exclusive Live Performances",
                      accent: "border-purple-500/10",
                    },
                    {
                      icon: "🎵",
                      text: "High-End Collaborations",
                      accent: "border-purple-500/10",
                    },
                    {
                      icon: "📺",
                      text: "Media & Press Interviews",
                      accent: "border-purple-500/10",
                    },
                    {
                      icon: "💼",
                      text: "Strategic Partnerships",
                      accent: "border-purple-500/10",
                    },
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      className={`flex items-center gap-4 sm:gap-6 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl bg-black/30 border ${item.accent} backdrop-blur-xl hover:scale-[1.01] hover:border-purple-500/20 hover:shadow-md hover:shadow-purple-500/10 transition-all duration-300 group`}
                      whileHover={{ x: 3 }}
                    >
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-black border border-purple-500/20 rounded-lg sm:rounded-xl flex items-center justify-center text-sm sm:text-base md:text-xl shadow-md shadow-purple-500/10 group-hover:shadow-purple-500/20 transition-all duration-300">
                        {item.icon}
                      </div>
                      <span className="text-white font-semibold text-sm sm:text-base md:text-lg group-hover:text-purple-200 transition-colors duration-300">
                        {item.text}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            {/* Responsive Contact Form - Right Side */}
            <motion.div
              className="lg:col-span-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <BookingForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
            </motion.div>
          </div>
        </div>
      </section>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        toastStyle={{
          borderRadius: "16px",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(147,51,234,0.15)",
          background: "linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(20,20,30,0.95) 100%)",
          boxShadow: "0 20px 40px -12px rgba(147,51,234,0.2)",
        }}
      />
    </>
  )
}
