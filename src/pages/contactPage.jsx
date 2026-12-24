import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  MapPin,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Youtube,
  Send,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please complete all fields.");
      return;
    }

    try {
      setSending(true);

      await axios.post(`${API_URL}/api/contact`, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });

      toast.success("Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error("Unable to send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      href: "#",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "#",
    },
    {
      name: "YouTube",
      icon: Youtube,
      href: "#",
    },
  ];

  return (
    <section className="min-h-screen bg-[#F8F3EF] px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B88978]">
            <Sparkles size={15} />
            We'd Love To Hear From You
          </div>

          <h1 className="font-serif text-4xl text-[#3D302C] sm:text-5xl lg:text-6xl">
            Let's Start a
            <span className="block italic text-[#B88978]">
              Conversation.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#806B62] sm:text-base">
            Have a question about our products or need a little beauty
            guidance? We're here to help you feel confident and beautiful.
          </p>
        </div>

        {/* Main Contact Layout */}
        <div className="grid overflow-hidden rounded-3xl border border-[#E8DAD2] bg-white shadow-[0_20px_60px_rgba(61,48,44,0.06)] lg:grid-cols-5">

          {/* Contact Information */}
          <div className="relative overflow-hidden bg-[#3D302C] p-7 text-white sm:p-10 lg:col-span-2">

            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#C6A58F]/20" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#C6A58F]/20" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#B88978]/10 blur-2xl" />

            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6B59F]">
                Get In Touch
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
                We're always
                <span className="block italic text-[#D6B59F]">
                  happy to help.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#D6C9C2]">
                Your experience matters to us. Reach out with any questions,
                feedback, or concerns. Our team will be delighted to assist.
              </p>

              {/* Contact Details */}
              <div className="mt-12 space-y-8">

                <div className="flex items-start gap-4">
                  <div className="rounded-xl border border-[#D6B59F]/20 bg-white/5 p-3 text-[#D6B59F]">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Our Location
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#D6C9C2]">
                      Crystal Beauty
                      <br />
                      Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl border border-[#D6B59F]/20 bg-white/5 p-3 text-[#D6B59F]">
                    <Mail size={21} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Email Us
                    </h3>
                    <p className="mt-2 text-sm text-[#D6C9C2]">
                      manjitharulezz123@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl border border-[#D6B59F]/20 bg-white/5 p-3 text-[#D6B59F]">
                    <MessageCircle size={21} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Customer Support
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#D6C9C2]">
                      Questions about orders, products, or deliveries?
                      Send us a message.
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="border-t mt-14 border-white/10 pt-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B59F]">
                  Follow Our Journey
                </h3>

                <div className="flex gap-3 mt-5">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target={social.href !== "#" ? "_blank" : undefined}
                        rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                        aria-label={social.name}
                        className="rounded-full border border-white/15 p-3 text-[#D6C9C2] transition duration-300 hover:border-[#D6B59F] hover:bg-[#D6B59F] hover:text-[#3D302C]"
                      >
                        <Icon size={19} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-7 sm:p-10 lg:col-span-3 lg:p-14">
            <div className="mb-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88978]">
                Contact Form
              </p>

              <h2 className="mt-3 font-serif text-3xl text-[#3D302C] sm:text-4xl">
                Send Us a Message
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#9A8176]">
                Fill in the details below and we'll get back to you as soon
                as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-[#3D302C]"
                >
                  Your Name <span className="text-[#B88978]">*</span>
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  maxLength={100}
                  className="w-full rounded-xl border border-[#E8DAD2] bg-[#FDFBF9] px-5 py-4 text-sm text-[#3D302C] outline-none transition placeholder:text-[#B4A39A] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-[#3D302C]"
                >
                  Email Address <span className="text-[#B88978]">*</span>
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                  className="w-full rounded-xl border border-[#E8DAD2] bg-[#FDFBF9] px-5 py-4 text-sm text-[#3D302C] outline-none transition placeholder:text-[#B4A39A] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-[#3D302C]"
                >
                  Your Message <span className="text-[#B88978]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows={6}
                  required
                  maxLength={3000}
                  className="w-full resize-none rounded-xl border border-[#E8DAD2] bg-[#FDFBF9] px-5 py-4 text-sm leading-6 text-[#3D302C] outline-none transition placeholder:text-[#B4A39A] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
                />
                <p className="mt-2 text-right text-xs text-[#A38B80]">
                  {formData.message.length}/3000
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={sending}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#B88978] px-7 py-4 text-sm font-semibold tracking-wide text-white transition duration-300 hover:bg-[#9A765F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {sending ? "SENDING MESSAGE..." : "SEND MESSAGE"}

                <Send
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-xs leading-5 text-[#A38B80]">
                By submitting this form, you agree to be contacted regarding
                your inquiry.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-12 text-center">
          <p className="font-serif text-xl italic text-[#9A765F]">
            Beauty begins with feeling good about yourself.
          </p>
        </div>
      </div>
    </section>
  );
}
