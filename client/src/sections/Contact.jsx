import { useState } from "react";
import { motion } from "motion/react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Mail,
  Send,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error("Email configuration is missing.");
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: publicKey,
        }
      );

      toast.success("Message sent successfully! I'll get back to you soon.");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error(
        "Message could not be sent. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const contactLinks = [
    {
      icon: FaGithub,
      label: "GitHub",
      value: "Explore my repositories",
      href: "https://github.com/AbdulArfaz",
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      value: "Let's connect professionally",
      href: "https://www.linkedin.com/in/abdul-arfaz-36344a255/",
    },
  ];

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-[#111719]/80 px-4 py-4 text-sm font-medium text-white outline-none transition-all duration-300 focus:border-blue-400/70 focus:bg-[#111719] focus:shadow-[0_0_18px_rgba(59,130,246,0.10)] placeholder:text-gray-500";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#151719] px-5 py-28 sm:px-8 lg:px-16"
    >

      <div className="pointer-events-none absolute -left-40 top-20 h-125 w-125 rounded-full bg-emerald-500/15 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-125 w-125 rounded-full bg-blue-500/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

  
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-orange-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's Build Something{" "}
            <span className="bg-linear-to-r from-orange-300 to-orange-500 bg-clip-text text-transparent">
              Together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm font-medium leading-8 text-gray-300 sm:text-base">
            Have an idea, an opportunity, or a project in mind?
            I'd love to connect, discuss ideas, and explore how we
            can create something meaningful together.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

      
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/30 bg-linear-to-br from-emerald-500/35 via-emerald-950/40 to-[#151719] p-7 shadow-[0_0_55px_rgba(16,185,129,0.10)] sm:p-9"
          >
       
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-green-500/15 blur-[100px]" />

            <div className="relative z-10">

              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400/15 text-emerald-200 shadow-[0_0_25px_rgba(16,185,129,0.12)]">
                <Mail size={24} />
              </span>

              <h3 className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-white">
                Let's talk about your next idea.
              </h3>

              <p className="mt-5 text-sm font-medium leading-8 text-gray-300">
                I'm open to entry-level opportunities, internships,
                collaborations, and interesting projects involving
                full-stack development and AI integration.
              </p>

     
              <a
                href="mailto:lebronjamesuno23@gmail.com"
                className="mt-7 flex items-center gap-3 rounded-2xl border border-emerald-300/20 bg-emerald-950/30 p-4 transition-all duration-300 hover:border-emerald-300/50 hover:bg-emerald-400/10"
              >
                <Mail size={21} className="shrink-0 text-emerald-200" />

                <span className="break-all text-sm font-bold text-white">
                  lebronjamesuno23@gmail.com
                </span>

                <ArrowUpRight size={19} className="shrink-0 text-emerald-200" />
              </a>

  
              <div className="mt-8 space-y-4">
                {contactLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-emerald-300/15 bg-emerald-950/25 p-4 transition-all duration-300 hover:border-emerald-300/40 hover:bg-emerald-400/10"
                  >
                    <div className="flex items-center gap-4">

                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-300/15 bg-emerald-400/10 text-emerald-200 transition-all group-hover:scale-105 group-hover:bg-emerald-400/20">
                        <item.icon size={22} />
                      </span>

                      <div>
                        <p className="text-base font-bold text-white">
                          {item.label}
                        </p>

                        <p className="mt-1 text-xs font-medium text-gray-300">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-emerald-200/70 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-200"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-12 border-t border-emerald-300/20 pt-7">
              <div className="flex items-center gap-3 text-gray-200">
                <MapPin size={19} className="text-emerald-300" />

                <span className="text-sm font-semibold">
                  Guwahati, Assam, India
                </span>
              </div>

              <p className="mt-5 text-xs font-medium text-gray-400">
                Available for opportunities and collaborations.
              </p>
            </div>
          </motion.div>

    
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-blue-400/30 bg-linear-to-br from-blue-500/35 via-blue-950/40 to-[#151719] p-7 shadow-[0_0_55px_rgba(59,130,246,0.10)] sm:p-9"
          >

            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-400/20 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-500/15 blur-[100px]" />

            <div className="relative z-10">

              <h3 className="text-3xl font-extrabold tracking-tight text-white">
                Send me a message
              </h3>

              <p className="mt-3 text-sm font-medium leading-7 text-gray-300">
                Fill in the details below and let's start a conversation.
              </p>

 
              <div className="mt-9 grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-3 block text-sm font-bold text-gray-200">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold text-gray-200">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="mb-3 block text-sm font-bold text-gray-200">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  className={inputStyle}
                />
              </div>

  
              <div className="mt-6">
                <label className="mb-3 block text-sm font-bold text-gray-200">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  className={`${inputStyle} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-blue-400 to-blue-500 px-6 py-4 text-sm font-extrabold text-[#07111f] shadow-[0_8px_30px_rgba(59,130,246,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-300 hover:to-blue-400 hover:shadow-[0_10px_35px_rgba(59,130,246,0.30)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    Sending Message...
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#07111f]/30 border-t-[#07111f]" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>

            </div>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;