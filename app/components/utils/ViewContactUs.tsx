"use client";
import React, { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalBody,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
} from "@nextui-org/react";
import { Mail, Phone, MapPin, Send, X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

const services = [
  { key: "web-design", label: "Web & Mobile Design" },
  { key: "web-dev", label: "Web & Mobile Development" },
  { key: "cloud-saas", label: "Cloud Native & SaaS Development" },
  { key: "ecommerce", label: "E-Commerce Solutions" },
  { key: "enterprise", label: "Enterprise Software" },
  { key: "mobile-app", label: "iOS / Android App" },
  { key: "other", label: "Other / Not Sure" },
];

const budgets = [
  { key: "under-5k", label: "Under $5,000" },
  { key: "5k-15k", label: "$5,000 – $15,000" },
  { key: "15k-50k", label: "$15,000 – $50,000" },
  { key: "50k-plus", label: "$50,000+" },
];

const contactInfo = [
  {
    icon: <Mail size={18} />,
    label: "Email Us",
    value: "hello@coredigitx.com",
    href: "mailto:hello@coredigitx.com",
  },
  {
    icon: <Phone size={18} />,
    label: "Call Us",
    value: "+94 765745543",
    href: "tel:+94765745543",
  },
  {
    icon: <MapPin size={18} />,
    label: "Location",
    value: "Nugegoda, Sri Lanka",
    href: "https://www.google.com/maps/search/?api=1&query=Nugegoda%2C+Sri+Lanka",
  },
];

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
};

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleChange = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSendError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json() as { error?: string };
        setSendError(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setSendError("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setSendError(null);
    setForm(EMPTY_FORM);
    onClose();
  };

  return (
    <Modal
      aria-label="Contact CoreDigit X"
      isOpen={isOpen}
      onOpenChange={handleClose}
      size="4xl"
      scrollBehavior="inside"
      classNames={{
        backdrop: "bg-black/60 backdrop-blur-sm",
        base: "bg-background border border-divider shadow-2xl m-4",
        closeButton: "hidden",
      }}
    >
      <ModalContent>
        {() => (
          <ModalBody className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-5 min-h-[600px]">

              {/* ── Left panel ──────────────────────────── */}
              <div className="lg:col-span-2 bg-[#193fb7] p-5 lg:p-8 rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none">
                <div>
                  <button
                    aria-label="Close contact form"
                    onClick={handleClose}
                    className="mb-3 lg:mb-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <X size={16} className="text-white" />
                  </button>

                  <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-2">
                    Get In Touch
                  </p>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight leading-tight mb-4">
                    Tell us what you need.
                  </h2>
                  <p className="hidden lg:block text-white/90 text-sm leading-relaxed mb-10">
                    Share your goals, timeline and any questions about the project.
                  </p>

                  <div className="hidden lg:flex flex-col gap-5">
                    {contactInfo.map((item) => (
                      <a key={item.label} href={item.href} className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0 group-hover:bg-white/25 transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-white/60 text-xs font-medium">{item.label}</p>
                          <p className="text-white text-sm font-semibold">{item.value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

              </div>

              {/* ── Right panel ─────────────────────────── */}
              <div className="lg:col-span-3 min-w-0 p-5 lg:p-8 flex flex-col justify-center">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center gap-6 py-12">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
                      <Send size={32} className="text-emerald-500" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Message Sent! 🎉</h3>
                      <p className="text-foreground/60 max-w-sm">
                        Thanks, <strong>{form.name}</strong>! We&apos;ve received your message and will
                        be in touch at <strong>{form.email}</strong> within 24 hours.
                      </p>
                    </div>
                    <Button
                      color="primary"
                      className="rounded-full px-8 font-semibold"
                      onPress={handleClose}
                    >
                      Close
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-1">Send us a message</h3>
                      <p className="text-foreground/50 text-sm">
                        We typically reply within one business day.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="Full Name"
                          placeholder="John Smith"
                          value={form.name}
                          onValueChange={(v) => handleChange("name", v)}
                          isRequired
                          variant="bordered"
                          classNames={{ inputWrapper: "border-divider" }}
                        />
                        <Input
                          label="Email Address"
                          placeholder="john@example.com"
                          type="email"
                          value={form.email}
                          onValueChange={(v) => handleChange("email", v)}
                          isRequired
                          variant="bordered"
                          classNames={{ inputWrapper: "border-divider" }}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="Phone (optional)"
                          placeholder="+1 555 000 0000"
                          type="tel"
                          value={form.phone}
                          onValueChange={(v) => handleChange("phone", v)}
                          variant="bordered"
                          classNames={{ inputWrapper: "border-divider" }}
                        />
                        <Select
                          label="Service Interested In"
                          placeholder="Select a service"
                          selectedKeys={form.service ? [form.service] : []}
                          onSelectionChange={(keys) =>
                            handleChange("service", Array.from(keys)[0] as string)
                          }
                          variant="bordered"
                          classNames={{ trigger: "border-divider" }}
                        >
                          {services.map((s) => (
                            <SelectItem key={s.key}>{s.label}</SelectItem>
                          ))}
                        </Select>
                      </div>

                      <Select
                        label="Estimated Budget"
                        placeholder="Select a budget range"
                        selectedKeys={form.budget ? [form.budget] : []}
                        onSelectionChange={(keys) =>
                          handleChange("budget", Array.from(keys)[0] as string)
                        }
                        variant="bordered"
                        classNames={{ trigger: "border-divider" }}
                      >
                        {budgets.map((b) => (
                          <SelectItem key={b.key}>{b.label}</SelectItem>
                        ))}
                      </Select>

                      <Textarea
                        label="Tell us about your project"
                        placeholder="Describe your project, goals, timeline, or any specific requirements…"
                        value={form.message}
                        onValueChange={(v) => handleChange("message", v)}
                        isRequired
                        minRows={4}
                        variant="bordered"
                        classNames={{ inputWrapper: "border-divider" }}
                      />

                      <Button
                        type="submit"
                        color="primary"
                        size="lg"
                        isLoading={loading}
                        className="w-full rounded-full font-bold text-base mt-1"
                        endContent={!loading && <Send size={16} />}
                      >
                        {loading ? "Sending…" : "Send Message"}
                      </Button>

                      {/* Error feedback */}
                      {sendError && (
                        <p className="text-sm text-red-500 text-center mt-1">{sendError}</p>
                      )}
                    </form>
                  </>
                )}
              </div>

            </div>
          </ModalBody>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ContactModal;
