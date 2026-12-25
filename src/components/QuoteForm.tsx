"use client";

import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { company } from "@/data/company";
import { productCategories } from "@/data/products";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/quote-schema";

interface QuoteFormProps {
  defaultCategory?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string; snapshot: QuoteFormValues }
  | { status: "error"; message: string };

export default function QuoteForm({ defaultCategory = "" }: QuoteFormProps) {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const initialCategory = useMemo(() => {
    if (!defaultCategory) return "";
    const match = productCategories.find(
      (c) => c.key === defaultCategory || c.label.toLowerCase() === defaultCategory.toLowerCase()
    );
    return match ? match.label : defaultCategory;
  }, [defaultCategory]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      country: "",
      productCategory: initialCategory,
      estimatedQuantity: "",
      customizationRequirements: "",
      message: "",
    },
  });

  const onSubmit = async (values: QuoteFormValues) => {
    setSubmitState({ status: "submitting" });
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setSubmitState({
          status: "success",
          message:
            data.message ||
            "Your B2B enquiry has been received by our sales team.",
        });
        reset();
        return;
      }

      if (response.status === 501 && data.code === "BACKEND_NOT_CONFIGURED") {
        setSubmitState({
          status: "unconfigured",
          message: data.error,
          snapshot: values,
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          data.error ||
          "Could not submit your enquiry. Please check your details and try again.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your enquiry. Please verify your connection or contact us directly.",
      });
    }
  };

  const buildMailtoHref = (v: QuoteFormValues) => {
    const subject = encodeURIComponent(
      `B2B Quote Enquiry: ${v.productCategory} — ${v.companyName}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${v.fullName}`,
        `Company: ${v.companyName}`,
        `Email: ${v.email}`,
        `Phone: ${v.phone}`,
        `Country: ${v.country}`,
        `Product Category: ${v.productCategory}`,
        `Estimated Quantity: ${v.estimatedQuantity}`,
        v.customizationRequirements
          ? `Customization: ${v.customizationRequirements}`
          : null,
        "",
        "Message:",
        v.message,
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (v: QuoteFormValues) => {
    const text = encodeURIComponent(
      `B2B Quote Enquiry from ${v.fullName} (${v.companyName}, ${v.country}) | Category: ${v.productCategory} | Est. Qty: ${v.estimatedQuantity} | ${v.message}`
    );
    return `${company.whatsappHref}?text=${text}`;
  };

  const inputBase =
    "mt-2 w-full rounded-2xl border border-[#D9D9D5] bg-[#F6F4EF]/60 px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#5A5A56]/60 transition-colors focus:border-[#171717] focus:bg-white focus:outline-none";

  return (
    <div className="rounded-[28px] border border-[#D9D9D5] bg-white p-6 sm:p-10 lg:p-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#D9D9D5] pb-5">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E76F36]">
            B2B Quotation Form
          </span>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#171717]">
            Project & Wholesale Brief
          </h2>
        </div>
        <span className="rounded-full bg-[#ECE8DF] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#5A5A56]">
          Validated via Zod · /api/quote
        </span>
      </div>

      {submitState.status === "success" && (
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Enquiry Sent</p>
            <p className="mt-1 text-sm text-emerald-900/80">
              {submitState.message}
            </p>
          </div>
        </div>
      )}

      {submitState.status === "unconfigured" && (
        <div className="mb-8 space-y-4 rounded-2xl border border-[#E76F36]/40 bg-[#F6F4EF] p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-[#E76F36] mt-0.5" />
            <div>
              <p className="font-semibold text-sm text-[#171717]">
                Form Validated — Backend Integration Point Ready
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#5A5A56]">
                {submitState.message}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pl-8">
            <a
              href={buildMailtoHref(submitState.snapshot)}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#E76F36]"
            >
              <Mail className="h-3.5 w-3.5" />
              Open Pre-filled Email
            </a>
            <a
              href={buildWhatsAppHref(submitState.snapshot)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717] transition-colors hover:border-[#171717]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Send via WhatsApp
            </a>
          </div>
        </div>
      )}

      {submitState.status === "error" && (
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-950">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Submission Error</p>
            <p className="mt-1 text-sm text-red-900/80">{submitState.message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Your full name"
              {...register("fullName")}
              className={inputBase}
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="companyName"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Company Name *
            </label>
            <input
              id="companyName"
              type="text"
              placeholder="Registered business name"
              {...register("companyName")}
              className={inputBase}
            />
            {errors.companyName && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.companyName.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Business Email *
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              {...register("email")}
              className={inputBase}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+00 000 000 0000"
              {...register("phone")}
              className={inputBase}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="country"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Country *
            </label>
            <input
              id="country"
              type="text"
              placeholder="Destination country"
              {...register("country")}
              className={inputBase}
            />
            {errors.country && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.country.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="productCategory"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Product Category *
            </label>
            <select
              id="productCategory"
              {...register("productCategory")}
              className={inputBase}
            >
              <option value="">Select category</option>
              {productCategories
                .filter((c) => c.key !== "all")
                .map((cat) => (
                  <option key={cat.key} value={cat.label}>
                    {cat.label}
                  </option>
                ))}
            </select>
            {errors.productCategory && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.productCategory.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="estimatedQuantity"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Estimated Quantity *
            </label>
            <input
              id="estimatedQuantity"
              type="text"
              placeholder="e.g. 500 units / 1×20ft"
              {...register("estimatedQuantity")}
              className={inputBase}
            />
            {errors.estimatedQuantity && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.estimatedQuantity.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="customizationRequirements"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
          >
            Customization / OEM Requirements
          </label>
          <input
            id="customizationRequirements"
            type="text"
            placeholder="Optional: colour match, private-label packaging, logo print, hinge preference"
            {...register("customizationRequirements")}
            className={inputBase}
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
          >
            Additional Message *
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Share pan shape references, target market, shipping preference, or catalogue request details…"
            {...register("message")}
            className={`${inputBase} resize-y`}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#5A5A56]">
            By submitting, you acknowledge our{" "}
            <a href="/privacy" className="underline hover:text-[#171717]">
              Privacy Policy
            </a>
            .
          </p>
          <button
            type="submit"
            disabled={submitState.status === "submitting"}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#171717] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#F6F4EF] transition-colors hover:bg-[#E76F36] disabled:opacity-60"
          >
            {submitState.status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Submit Enquiry
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
