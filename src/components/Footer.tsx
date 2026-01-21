import { motion } from "motion/react";
import { Linkedin, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

export function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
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

    // Simulate form submission
    setTimeout(() => {
      console.log("Form submitted:", formData);
      toast.success(
        "Message sent successfully! I'll get back to you soon.",
      );
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1000);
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
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 items-start mb-12">
          {/* Headline Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:pt-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Ready to
            </h2>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#2962FF] to-[#00E5FF] text-transparent bg-clip-text">
              see results?
            </h2>
            <p className="text-xl text-gray-400">
              Let's discuss how I can help transform your
              complex challenges into elegant solutions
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
                <Label
                  htmlFor="phone"
                  className="text-gray-300"
                >
                  Phone Number{" "}
                  <span className="text-[#00E5FF]">*</span>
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
              <Label
                htmlFor="message"
                className="text-gray-300"
              >
                Message{" "}
                <span className="text-[#00E5FF]">*</span>
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="bg-black/50 border-gray-700 focus:border-[#2962FF] text-white resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#2962FF] to-[#00E5FF] hover:from-[#1e4dd8] hover:to-[#00c5d9] text-white font-semibold py-6 text-lg shadow-lg shadow-[#2962FF]/50 hover:shadow-[#00E5FF]/50 transition-all duration-300 rounded-full"
            >
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </>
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
            <a
              href="#"
              className="hover:text-gray-400 transition-colors"
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a
              href="#"
              className="hover:text-gray-400 transition-colors"
            >
              Legal
            </a>
            <span>•</span>
            <span>© 2026 Martin Dworak</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}