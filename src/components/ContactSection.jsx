import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import { FiSend, FiUser, FiMail, FiMessageSquare, FiClock } from "react-icons/fi";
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

  const notifySuccess = () => toast.success("Message sent successfully!", {
    position: "bottom-center",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    className: "toast-stark toast-stark-success",
    bodyClassName: "font-inter",
    progressClassName: "bg-accent",
  });

  const notifyFail = () => toast.error("Message failed. Please try again.", {
    position: "bottom-center",
    autoClose: 4000,
    className: "toast-stark toast-stark-error",
    bodyClassName: "font-inter",
    progressClassName: "bg-error",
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

  return (
    <section id="contact" className="section bg-surface relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-full h-full max-w-[500px] max-h-[500px] bg-gradient-to-bl from-gold/5 via-transparent to-accent-primary/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <span className="badge badge-gold font-mono text-xs mb-4">CONTACT.LINK</span>
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-divider" />
          <p className="section-description">
            Ready to bring your ideas to life? Let&apos;s start a conversation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="w-full">
            <motion.div
              className="card card-hover p-6 sm:p-8 md:p-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {/* Header */}
              <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-text-primary mb-2">
                  Let&apos;s Work Together
                </h3>
                <p className="text-text-secondary">
                  Got a project in mind? Drop me a message!
                </p>
              </motion.div>

              <form ref={formRef} onSubmit={handleSubmitForm} className="contact-form space-y-5">
                {/* Name & Email Row */}
                <div className="contact-form-row">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                      <FiUser className="w-4 h-4 text-accent" />
                      <span>Name</span>
                    </label>
                    <input
                      {...register("user_name")}
                      className="input"
                      placeholder="Your name"
                      autoComplete="name"
                    />
                    {errors.user_name && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-sm text-error"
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
                    <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                      <FiMail className="w-4 h-4 text-accent" />
                      <span>Email</span>
                    </label>
                    <input
                      {...register("user_email")}
                      className="input"
                      placeholder="your@email.com"
                      autoComplete="email"
                      type="email"
                    />
                    {errors.user_email && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-sm text-error"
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
                  <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                    <FiMessageSquare className="w-4 h-4 text-accent" />
                    <span>Message</span>
                  </label>
                  <textarea
                    {...register("message")}
                    rows={5}
                    className="input resize-none min-h-[120px]"
                    placeholder="Tell me about your project, ideas, or just say hello..."
                  />
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-sm text-error"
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
                  className="pt-2"
                >
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn btn-primary w-full py-4"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-current/30 border-t-current rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <FiSend className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>

                {/* Response Time Note */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <p className="flex items-center justify-center gap-1 text-text-muted text-sm font-mono">
                    <FiClock className="w-4 h-4 text-gold" />
                    Usually respond within 24 hours
                  </p>
                </motion.div>
              </form>

              <ToastContainer
                position="bottom-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}