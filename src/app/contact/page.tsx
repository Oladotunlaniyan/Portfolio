"use client";

import { useState } from "react";
import { Mail, Copy, Check, Github, Linkedin, Twitter, Youtube, Instagram, Send, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { MaskLine, Reveal } from "@/components/motion-primitives";

const ENQUIRY_TYPES = [
  "Speaking Engagement / Keynote",
  "DevRel / Full-Time Role",
  "Technical Writing / Documentation",
  "Community Workshop",
  "General Collaboration"
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: ENQUIRY_TYPES[0],
    organization: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate submission / show confirmation
    setSubmitted(true);
  };

  return (
    <div className="py-10 sm:py-20 px-5 sm:px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <Reveal immediate y={16} duration={0.85}>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              <span>Get in Touch</span>
              <span aria-hidden="true">·</span>
              <span>Professional Enquiries</span>
            </div>
          </Reveal>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white">
            <MaskLine immediate delay={0.1} duration={1.12}>
              Let&apos;s Build Together
            </MaskLine>
          </h1>
          <Reveal immediate y={22} delay={0.22} duration={0.95}>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Whether you&apos;re looking to hire a Developer Advocate, invite me to keynote your conference, commission technical documentation, or collaborate on open source—my inbox is always open.
            </p>
          </Reveal>
        </div>

        {/* Grid: Contact Methods & Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Info & Social Channels */}
          <Reveal immediate y={32} delay={0.18} duration={1.0} className="lg:col-span-5 space-y-8">
            {/* Primary Email Card */}
            <div className="p-5 sm:p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-900/40 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                Direct Email
              </span>
              <div className="space-y-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-lg sm:text-xl font-medium text-neutral-900 dark:text-white hover:underline underline-offset-4 break-all block"
                >
                  {PROFILE.email}
                </a>
                <p className="text-xs text-neutral-500 font-light">
                  Direct line for all formal inquiries, interview invitations, and conference requests.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={handleCopyEmail}
                  className="min-h-[44px] px-4 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-white/15 bg-white dark:bg-white/10 hover:bg-neutral-100 dark:hover:bg-white/20 transition-colors inline-flex items-center gap-2 text-neutral-800 dark:text-neutral-200 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="min-h-[44px] px-4 py-2 text-xs font-medium rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Mail</span>
                </a>
              </div>
            </div>

            {/* Quick Context & Availability */}
            <div className="space-y-4 text-xs text-neutral-600 dark:text-neutral-400 font-light border-y border-neutral-200 dark:border-white/10 py-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Based in {PROFILE.location} · Open to global remote &amp; international travel</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Typical response time: 24 to 48 business hours</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                Connect on Social Networks
              </span>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/25 bg-white dark:bg-neutral-900/30 transition-all group flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-neutral-900 dark:text-white">
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>

                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/25 bg-white dark:bg-neutral-900/30 transition-all group flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-neutral-900 dark:text-white">
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>

                <a
                  href={PROFILE.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/25 bg-white dark:bg-neutral-900/30 transition-all group flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-neutral-900 dark:text-white">
                    <Twitter className="w-4 h-4" />
                    <span>Twitter / X</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>

                <a
                  href={PROFILE.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/25 bg-white dark:bg-neutral-900/30 transition-all group flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-neutral-900 dark:text-white">
                    <Youtube className="w-4 h-4" />
                    <span>YouTube</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>

                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/25 bg-white dark:bg-neutral-900/30 transition-all group flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-neutral-900 dark:text-white">
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>

                <a
                  href={PROFILE.socials.hashnode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/25 bg-white dark:bg-neutral-900/30 transition-all group flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-neutral-900 dark:text-white">
                    <span className="w-4 h-4 rounded-full bg-blue-600 text-[10px] font-bold text-white flex items-center justify-center">H</span>
                    <span>Hashnode</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>

                <a
                  href={PROFILE.socials.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/25 bg-white dark:bg-neutral-900/30 transition-all group flex items-center justify-between col-span-2"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-neutral-900 dark:text-white">
                    <span className="w-4 h-4 rounded-full bg-orange-500 text-[10px] font-bold text-white flex items-center justify-center">S</span>
                    <span>Substack</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Inquiry Form */}
          <Reveal immediate y={36} delay={0.28} duration={1.05} className="lg:col-span-7 p-5 sm:p-10 rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/50 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <Check className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
                    Message Prepared!
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name}. You can send this enquiry directly to <strong className="font-medium text-neutral-900 dark:text-white">{PROFILE.email}</strong> or click the button below to launch your email client.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `[${formData.subject}] from ${formData.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nOrganization: ${formData.organization}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
                    )}`}
                    className="px-6 py-3 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-sm font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        subject: ENQUIRY_TYPES[0],
                        organization: "",
                        message: ""
                      });
                    }}
                    className="px-6 py-3 rounded-xl border border-neutral-200 dark:border-white/15 text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-light text-neutral-900 dark:text-white">
                    Send a Message
                  </h3>
                  <p className="text-xs text-neutral-500 font-light">
                    Fill out the details below to initiate a conversation.
                  </p>
                </div>

                {/* Enquiry Type Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                    What is this regarding? *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full min-h-[46px] px-4 py-3 rounded-xl border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-800 text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-neutral-400 dark:focus:ring-white/20 transition-all"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-3 rounded-xl border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-800 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-neutral-400 dark:focus:ring-white/20 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-3 rounded-xl border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-800 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-neutral-400 dark:focus:ring-white/20 transition-all"
                    />
                  </div>
                </div>

                {/* Company / Organization */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                    Company / Organization (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Acme Tech, University Chapter, Conference Organizer"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full min-h-[46px] px-4 py-3 rounded-xl border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-800 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-neutral-400 dark:focus:ring-white/20 transition-all"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project, timeline, audience, or collaboration ideas..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-800 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-neutral-400 dark:focus:ring-white/20 transition-all resize-y"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-medium text-sm hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Collaboration Enquiry</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
