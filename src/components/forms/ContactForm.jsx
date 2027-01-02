"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle } from "lucide-react";
import { createSiteApi } from "@/lib/api";

const api = createSiteApi("UK");

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "", // stays empty: people never see it, spam programs fill it in
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.submitLead({
        ...form,
        interest: ["buying", "selling", "renting", "investing"].includes(form.subject)
          ? form.subject
          : "buying",
        source: "contact",
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.name === "TimeoutError" ? "This is taking too long. Check your connection and try again." : err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div role="status" className="card flex flex-col items-center py-12 text-center">
        <CheckCircle className="mb-4 h-12 w-12 text-primary" />
        <h3 className="mb-2 text-xl font-semibold text-heading">
          Thank you for your message
        </h3>
        <p className="text-body">
          We&apos;ll get back to you within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card relative space-y-5 overflow-hidden">
      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-field">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            type="text"
            required
            className="input-field"
            placeholder="John Smith"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="email" className="label-field">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            autoComplete="email"
            type="email"
            required
            className="input-field"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="label-field">
            Phone Number (optional)
          </label>
          <input
            id="phone"
            name="phone"
            autoComplete="tel"
            type="tel"
            className="input-field"
            placeholder="+44 7700 900000"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="subject" className="label-field">
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            required
            className="input-field"
            value={form.subject}
            onChange={handleChange}
          >
            <option value="">Select a topic</option>
            <option value="buying">Home Buying</option>
            <option value="selling">Home Selling</option>
            <option value="renting">Renting</option>
            <option value="investing">Property Investing</option>
            <option value="general">General Enquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label-field">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          maxLength={3500}
          required
          rows={5}
          className="input-field resize-none"
          placeholder="How can we help you?"
          value={form.message}
          onChange={handleChange}
        />
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
      </div>

      <p className="text-sm leading-6">
        We use these details to answer you. Read how we look after them in our <Link href="/privacy-policy" className="font-medium text-primary underline">privacy policy</Link>.
      </p>

      <button type="submit" className="btn-primary gap-2" disabled={loading}>
        <Send className="h-4 w-4" />
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
