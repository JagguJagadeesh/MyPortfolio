import { useState } from "react";
import emailjs from "@emailjs/browser";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2, Send } from "lucide-react";

import { profile } from "../../data/profile.js";

const schema = z.object({
  user_name: z.string().min(2, "Name must be at least 2 characters"),
  user_email: z.string().email("Enter a valid email address"),
  message: z.string().min(15, "Message must be at least 15 characters"),
});

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isConfigured = Boolean(serviceId && templateId && publicKey);

const fieldClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint transition-colors duration-200 focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, undefined, {
        publicKey,
        ...data,
      });
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const onWhatsApp = (data) => {
    const text = [
      `*New message from portfolio*`,
      `Name: ${data.user_name}`,
      `Email: ${data.user_email}`,
      `Message: ${data.message}`,
    ].join("%0A");
    const phone = profile.phoneHref.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
    setStatus("sent");
    reset();
  };

  // Without EmailJS credentials, open WhatsApp with all form data formatted.
  if (!isConfigured) {
    return (
      <form onSubmit={handleSubmit(onWhatsApp)} className="space-y-5" noValidate>
        <div className="rounded-xl border border-border bg-surface-2 p-5">
          <p className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
            <span>
              EmailJS isn&apos;t configured yet — your message will open in WhatsApp
              with all the details pre-filled instead.
            </span>
          </p>
        </div>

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
              Message via WhatsApp
            </>
          )}
        </button>

        <p aria-live="polite" className="text-sm">
          {status === "sent" && (
            <span className="text-accent">
              Ready — WhatsApp should open with your message pre-filled.
            </span>
          )}
          {status === "error" && (
            <span className="text-red-500">
              Couldn&apos;t open WhatsApp. Message me directly at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="underline underline-offset-2"
              >
                {profile.email}
              </a>
              .
            </span>
          )}
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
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

      <p aria-live="polite" className="text-sm">
        {status === "sent" && (
          <span className="text-accent">Message sent — thanks for reaching out.</span>
        )}
        {status === "error" && (
          <span className="text-red-500">
            The message couldn&apos;t be sent. Message me directly at{" "}
            <a
              href={`mailto:${profile.email}`}
              className="underline underline-offset-2"
            >
              {profile.email}
            </a>
            .
          </span>
        )}
      </p>
    </form>
  );
}
