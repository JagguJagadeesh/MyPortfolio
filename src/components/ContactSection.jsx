import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import { FiSend, FiUser, FiMail, FiMessageSquare } from "react-icons/fi";
import "react-toastify/dist/ReactToastify.css";

const schema = z.object({
  user_name: z.string().min(2, "Name must be at least 2 characters"),
  user_email: z.string().email("Invalid email address"),
  message: z.string().min(15, "Message must be at least 15 characters"),
});

export default function ContactSection() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const notifySuccess = () => toast.success("Message sent successfully! 🚀", {
    position: window.innerWidth < 768 ? "top-center" : "bottom-center",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });

  const notifyFail = () => toast.error("Message failed. Please try again.", {
    position: window.innerWidth < 768 ? "top-center" : "bottom-center",
    autoClose: 4000,
  });

  const sendEmail = async () => {
    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );
      notifySuccess();
      reset();
    } catch {
      notifyFail();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    handleSubmit(sendEmail)(e);
  };

  const inputStyle = `
    w-full
    px-3 py-3 sm:px-4 sm:py-3 md:px-4 md:py-4
    text-sm sm:text-base
    bg-[var(--color-titanium-silver)]/10 dark:bg-[var(--color-titanium-silver)]/20
    border border-[var(--color-border-subtle)]
    rounded-lg
    text-[var(--color-text-primary)]
    placeholder:text-[var(--color-text-muted)]
    focus:outline-none focus:ring-2 focus:ring-[var(--color-arc-reactor-blue)] focus:border-transparent
    transition-all duration-300
    touch-manipulation
  `;

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--color-bg-primary)] relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[var(--color-arc-reactor-blue)]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--color-armor-red)]/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Get&nbsp;In <span className="bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-arc-reactor-blue)] to-[var(--color-metallic-gold)] mx-auto rounded-full mb-8"></div>

          <p className="text-xl text-[var(--color-text-secondary)] mb-8">
            Ready to bring your ideas to life? Let&apos;s start a conversation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <motion.div
              className="max-w-2xl mx-auto bg-[var(--color-bg-card)] rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl border border-[var(--color-border-subtle)] p-4 sm:p-6 md:p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {/* Header */}
              <motion.div
                className="text-center mb-6 sm:mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                  Let&apos;s Work Together
                </h3>
                <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
                  Got a project in mind? Drop me a message!
                </p>
              </motion.div>

              <form ref={formRef} onSubmit={handleSubmitForm} className="space-y-4 sm:space-y-6">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <label className="flex items-center gap-2 text-sm font-medium bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                      <FiUser className="text-[var(--color-arc-reactor-blue)] text-sm sm:text-base" />
                      <span>Name</span>
                    </label>
                    <input
                      {...register("user_name")}
                      className={inputStyle}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                    {errors.user_name && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-xs sm:text-sm text-[var(--color-error)]"
                      >
                        {errors.user_name.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <label className="flex items-center gap-2 text-sm font-medium bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                      <FiMail className="text-[var(--color-arc-reactor-blue)] text-sm sm:text-base" />
                      <span>Email</span>
                    </label>
                    <input
                      {...register("user_email")}
                      className={inputStyle}
                      placeholder="your@email.com"
                      autoComplete="email"
                      type="email"
                    />
                    {errors.user_email && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-xs sm:text-sm text-[var(--color-error)]"
                      >
                        {errors.user_email.message}
                      </motion.p>
                    )}
                  </motion.div>
                </div>

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  <label className="flex items-center gap-2 text-sm font-medium bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                    <FiMessageSquare className="text-[var(--color-arc-reactor-blue)] text-sm sm:text-base" />
                    <span>Message</span>
                  </label>
                  <textarea
                    {...register("message")}
                    rows={window.innerWidth < 640 ? "4" : "5"}
                    className={`${inputStyle} resize-none min-h-[100px] sm:min-h-[120px]`}
                    placeholder="Tell me about your project, ideas, or just say hello..."
                  />
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-xs sm:text-sm text-[var(--color-error)]"
                    >
                      {errors.message.message}
                    </motion.p>
                  )}
                </motion.div>

                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="pt-2 sm:pt-4"
                >
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="
                      w-full
                      py-3 sm:py-4
                      px-4 sm:px-6
                      text-sm sm:text-base font-semibold
                      bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)]
                      hover:from-[var(--color-iron-man-crimson)] hover:to-[var(--color-armor-red)]
                      text-[var(--color-reactor-white)]
                      rounded-lg sm:rounded-xl
                      shadow-lg hover:shadow-xl
                      transition-all duration-300
                      disabled:opacity-50 disabled:cursor-not-allowed
                      flex items-center justify-center gap-2 sm:gap-3
                      touch-manipulation
                      min-h-[48px] sm:min-h-[52px]
                    "
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-[var(--color-reactor-white)]/30 border-t-[var(--color-reactor-white)] rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <FiSend className="text-sm sm:text-base" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <ToastContainer
        position={window.innerWidth < 768 ? "top-center" : "bottom-center"}
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        className="z-50"
        toastClassName="bg-[var(--color-bg-card)] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)]"
      />
    </section>
  );
}