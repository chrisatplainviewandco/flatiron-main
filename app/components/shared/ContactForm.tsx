"use client";

import { useState } from "react";
import Button from "./Button";

const inputClass =
  "w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-body-md placeholder:text-neutral-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent";
const textareaClass = `${inputClass} resize-y`;

interface ContactFormProps {
  buttonText?: string;
  buttonClassName?: string;
  formCardClassName?: string;
}

export default function ContactForm({
  buttonText = "BOOK A CALL",
  buttonClassName = "uppercase font-bold",
  formCardClassName = "",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className={formCardClassName}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
          disabled={status === "sending"}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            disabled={status === "sending"}
          />
          <input
            type="tel"
            placeholder="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
            disabled={status === "sending"}
          />
        </div>
        <textarea
          placeholder="Enter a message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={textareaClass}
          disabled={status === "sending"}
        />
        {status === "success" && (
          <p className="text-body-sm text-green-600 font-medium">
            Thanks! We&apos;ll be in touch soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-body-sm text-red-600 font-medium">{errorMessage}</p>
        )}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          className={buttonClassName}
        >
          {status === "sending" ? "Sending…" : buttonText}
        </Button>
      </form>
    </div>
  );
}
