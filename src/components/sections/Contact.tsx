import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/m3/Button";
import { useSnackbar } from "@/components/m3/Snackbar";
import { TextField, SelectField } from "@/components/m3/TextField";

// Web3Forms public access key (safe to expose; it only allows sending to the
// email it was created for). Get one at https://web3forms.com
const WEB3FORMS_ACCESS_KEY = "5a6d88d4-a502-45dc-ab6c-7fedef5295b8";

const topics = ["A design role", "A freelance project", "A walkthrough of NDA work", "Something else"];
const WALKTHROUGH = topics[2];

/** Lets "Request a walkthrough" links preselect the matching topic. */
export function requestWalkthrough() {
  window.dispatchEvent(new CustomEvent("contact-topic", { detail: WALKTHROUGH }));
}

type Fields = { name: string; phone: string; email: string; topic: string; message: string };
const empty: Fields = { name: "", phone: "", email: "", topic: topics[0], message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const snackbar = useSnackbar();
  const [form, setForm] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [botcheck, setBotcheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onTopic = (e: Event) => {
      const topic = (e as CustomEvent<string>).detail;
      setForm((f) => ({ ...f, topic }));
    };
    window.addEventListener("contact-topic", onTopic);
    return () => window.removeEventListener("contact-topic", onTopic);
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!emailPattern.test(form.email)) next.email = "Enter a valid email address, like name@company.com.";
    if (!form.message.trim()) next.message = "Write a short message.";
    setErrors(next);
    const first = (Object.keys(next) as (keyof Fields)[])[0];
    if (first) document.getElementById(`contact-${first}`)?.focus();
    return !first;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Contact Form Submission from ${form.name}`,
          from_name: "Portfolio Contact",
          botcheck,
          ...form,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        console.error("Form submission error:", data);
        snackbar(data.message || "Your message wasn't sent. Please try again.", "error");
        return;
      }
      snackbar("Message sent. I'll get back to you soon.", "success");
      setForm(empty);
    } catch (error) {
      console.error("Form submission error:", error);
      snackbar("Your message wasn't sent. Check your connection and try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-6">
      <div className="wrap">
        <div className="grid gap-10 rounded-[32px] bg-feature p-[clamp(28px,5vw,56px)] text-on-feature md:grid-cols-2 md:rounded-[48px]">
          <div>
            <h2 id="contact-title" className="m-0 mb-4 text-[clamp(34px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
              Let's talk about your product.
            </h2>
            <p className="m-0 max-w-[30em] text-lg opacity-80">
              A design role, a freelance project, or a walkthrough of my NDA work. I'll get back to you soon.
            </p>
          </div>
          <form onSubmit={onSubmit} noValidate className="grid gap-4">
            {/* Honeypot field for spam bots, hidden from real users */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField id="contact-name" name="name" label="Name" autoComplete="name" value={form.name} onChange={onChange} error={errors.name} required />
              <TextField id="contact-phone" name="phone" label="Phone number (optional)" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} />
            </div>
            <TextField id="contact-email" name="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={onChange} error={errors.email} required />
            <SelectField id="contact-topic" name="topic" label="Topic" value={form.topic} onChange={onChange} options={topics} />
            <TextField id="contact-message" name="message" label="Message" multiline value={form.message} onChange={onChange} error={errors.message} required />
            <div>
              <Button
                type="submit"
                size="lg"
                icon="send"
                loading={submitting}
                disabled={submitting}
                className="min-w-[214px] disabled:!cursor-progress disabled:!opacity-100"
              >
                {submitting ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
