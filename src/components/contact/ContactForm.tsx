"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, MessageSquare, Loader2 } from "lucide-react";

interface ContactFormProps {
  initialProductCode?: string;
}

export function ContactForm({ initialProductCode = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [productCode, setProductCode] = useState(initialProductCode);
  const [message, setMessage] = useState(
    initialProductCode
      ? `Please share availability and pricing details for product code ${initialProductCode}.`
      : ""
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          phone,
          email,
          productCode,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      setWhatsappUrl(data.whatsappUrl || "");
      setName("");
      setCompany("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting your enquiry. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === "success" && (
        <div className="border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div className="space-y-2">
              <p className="font-semibold">{feedback}</p>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#8B1218] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Send via WhatsApp Now
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1218]" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
            Full Name <span className="text-[#8B1218]">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 h-11 w-full border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
            Company / Workshop
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional company name"
            className="mt-1.5 h-11 w-full border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
            Phone / WhatsApp <span className="text-[#8B1218]">*</span>
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 ..."
            className="mt-1.5 h-11 w-full border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 h-11 w-full border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
          Product Code / Part Number (Optional)
        </label>
        <input
          type="text"
          value={productCode}
          onChange={(e) => setProductCode(e.target.value)}
          placeholder="e.g. FG-AF-001"
          className="mt-1.5 h-11 w-full border border-neutral-300 bg-white px-3.5 font-mono text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
          Enquiry Message <span className="text-[#8B1218]">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which automotive filters, quantities, or vehicle references you need..."
          className="mt-1.5 w-full border border-neutral-300 bg-white p-3.5 text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#8B1218] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#680C11] disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
