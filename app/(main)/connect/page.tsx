"use client";

import { useState } from "react";
import { toast } from "sonner";
import { socialsArr } from "@/consts";
import { Reveal } from "@/components/reveal";

const EMAIL = "dipanshuchoksi@gmail.com";

export default function ConnectPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to send message.");
        return;
      }
      toast.success("Message sent! I'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email.");
    }
  };

  return (
    <main className="flex-1 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <div className="mx-auto max-w-4xl w-full">
        {/* Header */}
        <Reveal direction="left">
          <div className="mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
            Let&apos;s Connect
          </h1>
          <div className="h-1 w-16 bg-primary rounded-full mb-3"></div>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
            Open to backend &amp; AI engineering roles, collaborations, or just a quick chat about systems and software.
          </p>
        </div>
        </Reveal>

        {/* Contact Form */}
        <Reveal direction="right" delay={100}>
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[#242424] bg-card/60 backdrop-blur-md p-6 sm:p-8 transition-colors duration-200 hover:border-[#414141] mb-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-foreground/90">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-foreground/90">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="message" className="text-xs font-semibold text-foreground/90">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, role, or idea..."
              className="w-full rounded-lg border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all h-10 px-6 bg-primary text-primary-foreground shadow-md hover:bg-primary/90 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <span>{sending ? "Sending..." : "Send Message"}</span>
          </button>
        </form>
        </Reveal>

        {/* Direct Email Card */}
        <Reveal direction="left" delay={150}>
        <div className="rounded-xl border border-[#242424] bg-card/60 backdrop-blur-md p-5 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/90 bg-muted/60 px-2 py-0.5 rounded-sm border border-[#242424] inline-block mb-2.5">
                Direct Email
              </span>

              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground mb-1.5">
                {EMAIL}
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Fastest way to reach me for opportunities or project inquiries.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium shrink-0">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors nav-link-underline"
              >
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors nav-link-underline cursor-pointer"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Socials Grid */}
        <Reveal direction="right" delay={200}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {socialsArr.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[#242424] bg-card/50 backdrop-blur-md p-5 transition-colors duration-200 hover:border-[#414141] flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-bold text-foreground nav-link-underline w-fit">
                  {social.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Connect on {social.name}
                </p>
              </div>
            </a>
          ))}
        </div>
        </Reveal>
      </div>
    </main>
  );
}
