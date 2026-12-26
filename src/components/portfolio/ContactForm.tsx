"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { EditorialHeading } from "./EditorialHeading";
import { TornPaper } from "./TornPaper";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const mountedAtRef = useRef<number>(Date.now());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverNote, setServerNote] = useState("");

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 2) {
      next.subject = "Please enter a subject (at least 2 characters).";
    }
    if (message.trim().length < 10) {
      next.message = "Please write at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Basic anti-bot timing check
    if (Date.now() - mountedAtRef.current < 1000) {
      setStatus("error");
      setServerNote("Submission was too fast. Please wait a moment and try again.");
      return;
    }

    setStatus("submitting");
    setServerNote("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website: website.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerNote(data?.error || "Could not send your message.");
        return;
      }

      setStatus("success");
      setServerNote(
        data?.message || "Your message has been delivered successfully."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
      setErrors({});
    } catch {
      setStatus("error");
      setServerNote("Network error while sending the message. Please try again.");
    }
  };

  return (
    <div className="bg-[#080808] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialHeading
          eyebrow="06 // CONTACT"
          title="LET'S BUILD SOMETHING"
          accentWord="MEANINGFUL."
          annotation="direct message &amp; collaboration"
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Red Torn Paper & Direct Channels */}
          <div className="space-y-8 lg:col-span-5">
            <TornPaper variant="red" edge="all" withTape tapePosition="top-left">
              <div className="p-7 sm:p-9">
                <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-white/85 uppercase">
                  DIRECT CHANNELS
                </span>
                <h2 className="font-display mt-3 text-3xl text-white uppercase sm:text-4xl">
                  ADAM LOULID
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Creative Developer, AI Enthusiast &amp; Digital Creator based in
                  Morocco.
                </p>

                <div className="mt-6 space-y-3 border-t border-white/25 pt-5">
                  <a
                    href="mailto:saidloulid331@gmail.com"
                    className="flex items-center justify-between border border-white/30 bg-[#080808]/30 px-4 py-3 font-mono text-xs tracking-[0.12em] text-white transition-colors hover:bg-[#080808]"
                  >
                    <span>EMAIL // saidloulid331@gmail.com</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                  <a
                    href="https://github.com/ftujjjsl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-white/30 bg-[#080808]/30 px-4 py-3 font-mono text-xs tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#080808]"
                  >
                    <span>GITHUB // @FTUJJJSL</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </TornPaper>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="dark-paper-surface space-y-6 border border-white/15 p-7 sm:p-10"
            >
              {/* Honeypot field hidden from users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.2em] text-white/75 uppercase"
                  >
                    FULL NAME *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E10613] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-xs text-[#E10613]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.2em] text-white/75 uppercase"
                  >
                    EMAIL ADDRESS *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E10613] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-xs text-[#E10613]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] tracking-[0.2em] text-white/75 uppercase"
                >
                  SUBJECT *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project idea, collaboration, or question"
                  className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E10613] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono text-xs text-[#E10613]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.2em] text-white/75 uppercase"
                >
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full resize-y border border-white/20 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E10613] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-xs text-[#E10613]">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-white/25 bg-[#080808] p-4 text-sm text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E10613]" />
                  <span>{serverNote}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 border border-[#E10613] bg-[#E10613]/15 p-4 text-sm text-white"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E10613]" />
                  <span>{serverNote}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-3 bg-[#E10613] px-7 py-4 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-white hover:text-[#080808] disabled:opacity-50"
              >
                <span>
                  {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
                </span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
