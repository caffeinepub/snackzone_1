import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you soon. 🍿");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ backgroundColor: "#F3E1C9", minHeight: "100vh" }}>
      <Header />
      <main className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#4A2C1A" }}
            >
              Get in Touch
            </h1>
            <p className="text-base" style={{ color: "#6B5448" }}>
              We&rsquo;d love to hear from you. Drop us a message!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.div
              className="bg-white rounded-3xl p-8 shadow-snack"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2
                className="text-xl font-bold mb-6"
                style={{ color: "#4A2C1A" }}
              >
                Send a Message
              </h2>
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center h-64 text-center"
                  data-ocid="contact.success_state"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h3
                    className="text-lg font-bold mb-2"
                    style={{ color: "#4A2C1A" }}
                  >
                    Message Sent!
                  </h3>
                  <p style={{ color: "#6B5448" }}>
                    We&rsquo;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium mb-1.5"
                        style={{ color: "#4A2C1A" }}
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl border bg-[#FFF7EE] text-sm focus:outline-none focus:ring-2"
                        style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium mb-1.5"
                        style={{ color: "#4A2C1A" }}
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="you@email.com"
                        className="w-full px-4 py-3 rounded-xl border bg-[#FFF7EE] text-sm focus:outline-none focus:ring-2"
                        style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "#4A2C1A" }}
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, subject: e.target.value }))
                      }
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 rounded-xl border bg-[#FFF7EE] text-sm focus:outline-none focus:ring-2"
                      style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "#4A2C1A" }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Tell us more..."
                      className="w-full px-4 py-3 rounded-xl border bg-[#FFF7EE] text-sm focus:outline-none focus:ring-2 resize-none"
                      style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                      data-ocid="contact.textarea"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-orange w-full py-3.5 text-sm tracking-wide font-semibold"
                    data-ocid="contact.submit_button"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="bg-white rounded-3xl p-7 shadow-snack">
                <h2
                  className="text-xl font-bold mb-6"
                  style={{ color: "#4A2C1A" }}
                >
                  Contact Information
                </h2>
                <div className="space-y-5">
                  {[
                    {
                      icon: <Mail size={20} />,
                      label: "Email",
                      value: "hello@snackzone.in",
                    },
                    {
                      icon: <Phone size={20} />,
                      label: "Phone",
                      value: "+91 98765 43210",
                    },
                    {
                      icon: <MapPin size={20} />,
                      label: "Address",
                      value: "123 Snack Street, Food Park, Mumbai 400001",
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-4 items-start">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: "rgba(242,138,26,0.15)",
                          color: "#F28A1A",
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p
                          className="text-xs font-semibold mb-0.5"
                          style={{ color: "#A08060" }}
                        >
                          {item.label}
                        </p>
                        <p
                          className="text-sm font-medium"
                          style={{ color: "#4A2C1A" }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-7 shadow-snack">
                <h3
                  className="text-base font-bold mb-4"
                  style={{ color: "#4A2C1A" }}
                >
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #F28A1A, #D86A06)",
                      color: "white",
                    }}
                    data-ocid="contact.link"
                  >
                    <Instagram size={18} /> Instagram
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{ backgroundColor: "#25D366", color: "white" }}
                    data-ocid="contact.link"
                  >
                    <MessageCircle size={18} /> WhatsApp
                  </a>
                </div>
              </div>

              <div
                className="rounded-3xl p-7"
                style={{
                  background:
                    "linear-gradient(135deg, #F28A1A 0%, #D86A06 100%)",
                }}
              >
                <h3 className="text-lg font-bold text-white mb-2">
                  Order Support
                </h3>
                <p className="text-sm text-white/85 mb-4">
                  Issues with your order? We respond within 2 hours on weekdays.
                </p>
                <a
                  href="mailto:support@snackzone.in"
                  className="inline-block bg-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                  style={{ color: "#D86A06" }}
                >
                  Email Support &rarr;
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
