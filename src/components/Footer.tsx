import { motion } from "motion/react";
import { Linkedin, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

// Web3Forms public access key (safe to expose; it only allows sending to the
// email it was created for). Get one at https://web3forms.com
const WEB3FORMS_ACCESS_KEY = "5a6d88d4-a502-45dc-ab6c-7fedef5295b8";

export function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.message
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Contact Form Submission from ${formData.name}`,
          from_name: "Portfolio Contact",
          botcheck,
          ...formData,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        console.error("Form submission error:", data);
        toast.error(data.message || "Failed to send message. Please try again.");
        return;
      }

      toast.success("Message sent successfully! I'll get back to you soon.");
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error(
        "Failed to send message. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-gradient-to-b from-[#050505] to-black py-24 px-4 overflow-hidden"
    >
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2962FF] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00E5FF] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,40%)_minmax(0,60%)] gap-12 items-start mb-12">
          {/* Headline Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:pt-8 min-w-0"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Ready to
            </h2>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#2962FF] to-[#00E5FF] text-transparent bg-clip-text">
              see results?
            </h2>
            <p className="text-xl text-gray-400">
              Let's discuss how I can help transform your complex challenges
              into elegant solutions
            </p>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-gray-900/70 to-gray-800/40 backdrop-blur-sm border border-gray-800 rounded-2xl p-8"
          >
            {/* Honeypot field for spam bots, hidden from real users */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-300">
                  Name <span className="text-[#00E5FF]">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-black/50 border-gray-700 focus:border-[#2962FF] text-white"
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-gray-300">
                  Phone Number <span className="text-[#00E5FF]">*</span>
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="bg-black/50 border-gray-700 focus:border-[#2962FF] text-white"
                  placeholder="+43 123 456 7890"
                />
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <Label htmlFor="email" className="text-gray-300">
                Email <span className="text-[#00E5FF]">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-black/50 border-gray-700 focus:border-[#2962FF] text-white"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="space-y-2 mb-6">
              <Label htmlFor="message" className="text-gray-300">
                Message <span className="text-[#00E5FF]">*</span>
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={10}
                className="bg-black/50 border-gray-700 focus:border-[#2962FF] text-white resize-none min-h-[160px]"
                placeholder="Tell me about your project..."
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full bg-[#2962FF] hover:bg-[#1e4dd8] text-white font-semibold py-6 text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(41,98,255,0.6)] active:scale-95 shadow-[0_0_20px_rgba(41,98,255,0.4)]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/0 via-[#00E5FF]/30 to-[#00E5FF]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              {isSubmitting ? (
                <span className="relative">Sending...</span>
              ) : (
                <span className="relative flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  Send Message
                </span>
              )}
            </Button>
          </motion.form>
        </div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-row justify-between items-center gap-6 pt-8 border-t border-gray-800"
        >
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/martin-dworak/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-[#00E5FF] transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-400 transition-colors">
              {/* Privacy Policy */}
            </a>
            {/* <span>•</span> */}
            <a href="#" className="hover:text-gray-400 transition-colors">
              {/* Legal */}
            </a>
            {/* <span>•</span> */}
            <span>© 2026 Martin Dworak</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
