"use client";

import { useState } from "react";
import { toast } from "sonner";
import { socialsArr } from "@/consts";
import { Reveal } from "@/components/shared/reveal";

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
    <main className="flex-1 py-12 md:py-24 px-6 overflow-x-hidden">
      <div className="mx-auto w-full max-w-lg">
        <Reveal direction="left">
          <div className="mb-8">
            <h1 className="text-section-title font-extrabold tracking-tight mb-2 text-foreground">
              Let&apos;s Connect
            </h1>
            <p className="text-body text-muted-foreground">
              Drop a message below, or email{" "}
              <span className="whitespace-nowrap">
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-foreground underline underline-offset-4 hover:text-brand transition-colors"
                >
                  {EMAIL}
                </a>{" "}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-label text-brand hover:opacity-80 transition-opacity cursor-pointer ml-1 whitespace-nowrap inline-block min-w-[68px] text-left"
                >
                  ({copied ? "copied" : "copy"})
                </button>
              </span>
            </p>
          </div>
        </Reveal>

        <Reveal direction="right" delay={100}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              id="name"
              type="text"
              required
              aria-label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full rounded-md border border-border bg-transparent px-4 py-3 text-body text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-brand transition-colors"
            />
            <input
              id="email"
              type="email"
              required
              aria-label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-md border border-border bg-transparent px-4 py-3 text-body text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-brand transition-colors"
            />
            <textarea
              id="message"
              required
              aria-label="Message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              className="w-full rounded-md border border-border bg-transparent px-4 py-3 text-body text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-brand transition-colors resize-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center rounded-md text-label font-semibold transition-all h-12 px-6 bg-primary text-primary-foreground hover:bg-brand hover:text-background disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-label text-muted-foreground">
            {socialsArr.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand transition-colors nav-link-underline"
              >
                {social.name}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
