import { useState } from "react";
import emailjs from "@emailjs/browser";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";

import { profile } from "../../data/profile.js";

const schema = z.object({
  user_name: z.string().min(2, "Name must be at least 2 characters"),
  user_email: z.string().email("Enter a valid email address"),
  message: z.string().min(15, "Message must be at least 15 characters"),
});

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const fieldClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint transition-colors duration-200 focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [formData, setFormData] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data, e) => {
    setStatus("sending");
    setFormData(data);
    try {
      await emailjs.sendForm(serviceId, templateId, e.target, {
        publicKey,
      });
      setStatus("sent");
      reset();
    } catch {
      // Email sending failed — fall back to WhatsApp with the same data.
      setStatus("error");
    }
  };

  const openWhatsApp = () => {
    if (!formData) return;
    const text = [
      "*New message from portfolio*",
      `Name: ${formData.user_name}`,
      `Email: ${formData.user_email}`,
      `Message: ${formData.message}`,
    ].join("%0A");
    const phone = profile.phoneHref.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  return (
    <form
      onSubmit={(e) => {
        handleSubmit(onSubmit)(e);
      }}
      className="space-y-5"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="font-mono text-[10px] tracking-tight text-ink-faint uppercase"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.user_name)}
            aria-describedby={errors.user_name ? "contact-name-error" : undefined}
            className={fieldClass}
            {...register("user_name")}
          />
          {errors.user_name && (
            <p id="contact-name-error" role="alert" className="text-[10px] text-red-500">
              {errors.user_name.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-email"
            className="font-mono text-[10px] tracking-tight text-ink-faint uppercase"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            aria-invalid={Boolean(errors.user_email)}
            aria-describedby={errors.user_email ? "contact-email-error" : undefined}
            className={fieldClass}
            {...register("user_email")}
          />
          {errors.user_email && (
            <p id="contact-email-error" role="alert" className="text-[10px] text-red-500">
              {errors.user_email.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="font-mono text-[10px] tracking-tight text-ink-faint uppercase"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about the role or project..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${fieldClass} resize-y`}
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="text-[10px] text-red-500">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Send message
          </>
        )}
      </button>

      {/* Outcome messages — the form stays visible either way. */}
      {status === "sent" && (
        <p className="text-sm text-accent">
          Message sent — thanks for reaching out.
        </p>
      )}

      {status === "error" && (
        <>
          <p className="text-sm text-ink-muted">
            Sorry for that — the message couldn&apos;t be sent. Try another way
            to connect below:
          </p>
          <button
            type="button"
            onClick={openWhatsApp}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <span className="font-medium text-accent">Message via WhatsApp</span>
          </button>
          <p className="mt-2 text-[10px] text-ink-faint">
            Your details are pre-filled — just send it.
          </p>
        </>
      )}
    </form>
  );
}
