"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { validateIndianPhone, getWhatsAppUrl } from "@/lib/utils";
import { BUSINESS_INFO, CATEGORIES } from "@/lib/constants";

interface EnquiryFormProps {
  productName?: string;
  defaultCategory?: string;
}

export default function EnquiryForm({ productName, defaultCategory }: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    category: defaultCategory || "",
    message: productName ? `I'm interested in "${productName}". Please share more details.` : "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validateIndianPhone(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", phone: "", email: "", category: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-8 px-4">
        <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
        <h3 className="font-display text-xl font-semibold text-warm-gray-800 mb-2">
          Enquiry Sent!
        </h3>
        <p className="text-sm text-warm-gray-600 mb-4">
          Thank you! Our team will get back to you within 2 hours.
        </p>
        <a
          href={getWhatsAppUrl(BUSINESS_INFO.whatsappNumber, formData.message || "Hi, I just submitted an enquiry on your website.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-full text-sm font-medium hover:bg-green-600 transition-colors"
        >
          Or chat instantly on WhatsApp →
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" id="enquiry" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="enquiry-name" className="block text-sm font-medium text-warm-gray-700 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          id="enquiry-name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2.5 border border-warm-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-gold-300 focus:border-gold-400 outline-none transition-all"
          placeholder="Your full name"
        />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="enquiry-phone" className="block text-sm font-medium text-warm-gray-700 mb-1">
          Phone <span className="text-red-500">*</span>
        </label>
        <input
          id="enquiry-phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-4 py-2.5 border border-warm-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-gold-300 focus:border-gold-400 outline-none transition-all"
          placeholder="10-digit mobile number"
          maxLength={10}
        />
        {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
      </div>

      {/* Email (optional) */}
      <div>
        <label htmlFor="enquiry-email" className="block text-sm font-medium text-warm-gray-700 mb-1">
          Email <span className="text-warm-gray-400">(optional)</span>
        </label>
        <input
          id="enquiry-email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2.5 border border-warm-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-gold-300 focus:border-gold-400 outline-none transition-all"
          placeholder="your@email.com"
        />
      </div>

      {/* Category */}
      <div>
        <label htmlFor="enquiry-category" className="block text-sm font-medium text-warm-gray-700 mb-1">
          Interested In
        </label>
        <select
          id="enquiry-category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="w-full px-4 py-2.5 border border-warm-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-gold-300 focus:border-gold-400 outline-none transition-all bg-white"
        >
          <option value="">Select category...</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
          <option value="scheme">Gold Savings Scheme</option>
          <option value="custom">Custom Order</option>
          <option value="repair">Repair</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-medium text-warm-gray-700 mb-1">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="enquiry-message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={4}
          className="w-full px-4 py-2.5 border border-warm-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-gold-300 focus:border-gold-400 outline-none transition-all resize-none"
          placeholder="Tell us what you're looking for..."
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      {/* Error state */}
      {status === "error" && (
        <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg">
          <AlertCircle size={16} className="text-red-500 shrink-0" />
          <p className="text-sm text-red-600">Something went wrong. Please try again or WhatsApp us directly.</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gold-600 hover:bg-gold-700 disabled:bg-gold-300 text-white font-medium rounded-lg transition-colors"
      >
        <Send size={16} />
        <span>{status === "submitting" ? "Sending..." : "Send Enquiry"}</span>
      </button>

      <p className="text-[10px] text-warm-gray-400 text-center">
        Your information is secure. We&apos;ll respond within 2 hours during business hours.
      </p>
    </form>
  );
}
