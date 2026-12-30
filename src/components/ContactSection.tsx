"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
  Info,
  ExternalLink,
  Check,
  Copy,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  COMPANY_INFO,
  SERVICE_OPTIONS,
} from "@/data/site";
import { SectionHeading } from "./SectionHeading";

interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  estimatedBudget: string;
  projectDescription: string;
  preferredMethod: "WhatsApp" | "Email";
}

interface PreparedAction {
  method: "WhatsApp" | "Email";
  url: string;
  formattedMessage: string;
}

export function ContactSection() {
  const [preparedAction, setPreparedAction] = useState<PreparedAction | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      serviceRequired: SERVICE_OPTIONS[0],
      estimatedBudget: BUDGET_OPTIONS[1],
      projectDescription: "",
      preferredMethod: "WhatsApp",
    },
  });

  const preferredMethod = useWatch({ control, name: "preferredMethod" });

  const onSubmit = (data: EnquiryFormValues) => {
    const lines = [
      "Hello Build With Vision Software Solutions,",
      "",
      "I would like to discuss a new project enquiry:",
      `• Full Name: ${data.fullName.trim()}`,
      `• Email Address: ${data.email.trim()}`,
      `• Phone / WhatsApp: ${data.phone.trim() || "Not provided"}`,
      `• Company Name: ${data.companyName.trim() || "Not provided"}`,
      `• Service Required: ${data.serviceRequired}`,
      `• Estimated Budget: ${data.estimatedBudget}`,
      "",
      "Project Description:",
      data.projectDescription.trim(),
    ];

    const formattedMessage = lines.join("\n");
    const encodedMessage = encodeURIComponent(formattedMessage);

    if (data.preferredMethod === "WhatsApp") {
      const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedMessage}`;
      setPreparedAction({
        method: "WhatsApp",
        url: whatsappUrl,
        formattedMessage,
      });
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } else {
      const subject = encodeURIComponent(
        `Project Enquiry - ${data.serviceRequired} (${data.fullName.trim()})`
      );
      const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${encodedMessage}`;
      setPreparedAction({
        method: "Email",
        url: mailtoUrl,
        formattedMessage,
      });
      window.location.assign(mailtoUrl);
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedAction) return;
    try {
      await navigator.clipboard.writeText(preparedAction.formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be restricted in some environments
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#050b1a]/70 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Start Your Project"
          title="Let’s Turn Your Idea Into Reality"
          subtitle="Tell us about your project requirements. Choose WhatsApp or Email below to send your enquiry directly to our team."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-7 sm:p-8">
              <h3 className="text-2xl font-bold text-white">
                Direct Contact Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Prefer reaching out directly? Connect with{" "}
                <span className="font-semibold text-white">
                  {COMPANY_INFO.name}
                </span>{" "}
                via WhatsApp, phone, or email.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    "Hello Build With Vision Software Solutions, I would like to enquire about a project."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/15"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      WhatsApp Us
                    </p>
                    <p className="text-base font-bold text-white">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-4 transition-all hover:border-blue-400/60 hover:bg-blue-500/15"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                      Email Us
                    </p>
                    <p className="truncate text-sm font-bold text-white sm:text-base">
                      {COMPANY_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.phoneDisplay.replace(/-/g, "")}`}
                  className="flex items-center gap-4 rounded-2xl border border-purple-500/30 bg-purple-500/10 p-4 transition-all hover:border-purple-400/60 hover:bg-purple-500/15"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                      Call Directly
                    </p>
                    <p className="text-base font-bold text-white">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-7 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Who We Work With
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  Startups, SMBs, Entrepreneurs, Restaurants &amp; Hotels,
                  Educational Institutions, Individual Clients &amp;
                  International Businesses.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Project Enquiry Form"
              className="glass-card rounded-3xl p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="John Doe"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "fullName-error" : undefined
                    }
                    {...register("fullName", {
                      required: "Full Name is required.",
                      minLength: {
                        value: 2,
                        message: "Please enter at least 2 characters.",
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none"
                  />
                  {errors.fullName && (
                    <p
                      id="fullName-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email", {
                      required: "Email Address is required.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address.",
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone / WhatsApp Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    {...register("phone", {
                      pattern: {
                        value: /^[+\d\s()-]{7,20}$/,
                        message: "Please enter a valid phone number.",
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none"
                  />
                  {errors.phone && (
                    <p
                      id="phone-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Company Name{" "}
                    <span className="text-xs text-slate-400">(Optional)</span>
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    placeholder="Your Startup or Business"
                    {...register("companyName")}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Service Required
                  </label>
                  <select
                    id="serviceRequired"
                    {...register("serviceRequired")}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Estimated Budget */}
                <div>
                  <label
                    htmlFor="estimatedBudget"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="estimatedBudget"
                    {...register("estimatedBudget")}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Description */}
              <div className="mt-5">
                <label
                  htmlFor="projectDescription"
                  className="block text-sm font-medium text-slate-200"
                >
                  Project Description <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="projectDescription"
                  rows={4}
                  placeholder="Tell us about your project goals, features you need, and target timeline..."
                  aria-invalid={Boolean(errors.projectDescription)}
                  aria-describedby={
                    errors.projectDescription
                      ? "projectDescription-error"
                      : undefined
                  }
                  {...register("projectDescription", {
                    required: "Project Description is required.",
                    minLength: {
                      value: 15,
                      message:
                        "Please describe your project in at least 15 characters.",
                    },
                  })}
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none"
                />
                {errors.projectDescription && (
                  <p
                    id="projectDescription-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.projectDescription.message}
                  </p>
                )}
              </div>

              {/* Preferred Contact Method */}
              <fieldset className="mt-6">
                <legend className="block text-sm font-medium text-slate-200">
                  Preferred Contact Method
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <label
                    className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                      preferredMethod === "WhatsApp"
                        ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-300 shadow-md shadow-emerald-950/40"
                        : "border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    <input
                      type="radio"
                      value="WhatsApp"
                      {...register("preferredMethod")}
                      className="sr-only"
                    />
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </label>

                  <label
                    className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                      preferredMethod === "Email"
                        ? "border-blue-400/70 bg-blue-500/15 text-blue-300 shadow-md shadow-blue-950/40"
                        : "border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    <input
                      type="radio"
                      value="Email"
                      {...register("preferredMethod")}
                      className="sr-only"
                    />
                    <Mail className="h-4 w-4" />
                    Email
                  </label>
                </div>
              </fieldset>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/30 transition-all hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/45 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                Send Enquiry
              </button>

              {/* Honest Instruction Banner After Preparing Enquiry */}
              <AnimatePresence>
                {preparedAction && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-2xl border border-cyan-500/40 bg-cyan-950/30 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-white">
                          Action Required: Complete Your{" "}
                          {preparedAction.method} Submission
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                          We have prepared your formatted project enquiry and
                          opened{" "}
                          <strong>
                            {preparedAction.method === "WhatsApp"
                              ? "WhatsApp"
                              : "your email application"}
                          </strong>
                          . Please press <strong>Send</strong> inside{" "}
                          {preparedAction.method === "WhatsApp"
                            ? "WhatsApp"
                            : "your email app"}{" "}
                          to submit your enquiry to our team.
                        </p>

                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={preparedAction.url}
                            target={
                              preparedAction.method === "WhatsApp"
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              preparedAction.method === "WhatsApp"
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/20 px-3.5 py-2 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition-colors hover:bg-cyan-500/30"
                          >
                            Open {preparedAction.method} Again
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                Copied Enquiry
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy Message
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
