"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://esme-portfolio-backend.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm"
        >
          Name
        </label>

        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          required
          className="w-full border-b border-[#F5EAE3]/50 bg-transparent px-0 py-3 text-[#F5F0E8] outline-none placeholder:text-[#E9D9CC]/60 focus:border-[#F5F0E8]"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm"
        >
          Email
        </label>

        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
          className="w-full border-b border-[#F5EAE3]/50 bg-transparent px-0 py-3 text-[#F5F0E8] outline-none placeholder:text-[#E9D9CC]/60 focus:border-[#F5F0E8]"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm"
        >
          Message
        </label>

        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project..."
          required
          className="w-full resize-none border-b border-[#F5EAE3]/50 bg-transparent px-0 py-3 text-[#F5F0E8] outline-none placeholder:text-[#E9D9CC]/60 focus:border-[#F5F0E8]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-[#F5F0E8] px-8 py-3 text-sm font-medium text-[#171513] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message →"}
      </button>

      {status && (
        <p className="text-sm text-[#F5F0E8]">
          {status}
        </p>
      )}
    </form>
  );
}