import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

type ContactForm = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

const contactDetails = [
  {
    icon: Mail,
    label: "Email Us",
    value: "navinduhansaka29@gmail.com",
    href: "mailto:navinduhansaka29@gmail.com",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (555) 234-5678",
    href: "tel:+15552345678",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "123 AutoDrive Blvd, Los Angeles, CA 90001",
    href: "https://maps.google.com",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon–Sat: 9am – 7pm  |  Sun: 10am – 5pm",
    href: undefined,
  },
];

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Contact form submitted:", data);
    setSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase mb-4 border border-primary/30 rounded-full px-4 py-1.5">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            We'd Love to <span className="text-primary">Hear From You</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have a question about a vehicle, need a test drive, or want to discuss financing? Reach out — we're here to help.
          </p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {contactDetails.map((item) => (
            <div
              key={item.label}
              className="flex gap-5 items-start bg-card border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-white font-medium hover:text-primary transition-colors"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-white font-medium">{item.value}</span>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-white/10 rounded-3xl p-8"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <CheckCircle className="w-16 h-16 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-muted-foreground mb-6">We'll get back to you within 24 hours.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <h2 className="text-xl font-bold text-white mb-6">Send a Message</h2>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Full Name *</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors text-sm"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Email *</label>
                  <input
                    {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors text-sm"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Phone</label>
                  <input
                    {...register("phone")}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Subject *</label>
                  <input
                    {...register("subject", { required: "Subject is required" })}
                    placeholder="e.g. Test drive request"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors text-sm"
                  />
                  {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Message *</label>
                <textarea
                  {...register("message", { required: "Message is required" })}
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors text-sm resize-none"
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
