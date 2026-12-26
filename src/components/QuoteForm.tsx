"use client";

import React, { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  MessageCircle,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import { company } from "@/data/company";
import { productCategories } from "@/data/products";
import {
  ALLOWED_DRAWING_EXTENSIONS,
  MAX_DRAWING_BYTES,
  quoteFormSchema,
  type QuoteFormValues,
} from "@/lib/quote-schema";

interface QuoteFormProps {
  defaultCategory?: string;
  defaultProduct?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string; snapshot: QuoteFormValues; drawingName?: string }
  | { status: "error"; message: string };

export default function QuoteForm({
  defaultCategory = "",
  defaultProduct = "",
}: QuoteFormProps) {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [drawingFile, setDrawingFile] = useState<File | null>(null);
  const [drawingError, setDrawingError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialCategory = useMemo(() => {
    if (!defaultCategory) return "";
    const match = productCategories.find(
      (c) =>
        c.key === defaultCategory ||
        c.label.toLowerCase() === defaultCategory.toLowerCase()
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
      materialPreference: "",
      colourPreference: "",
      hingeRequirement: "",
      packagingRequirements: "",
      oemRequirements: "",
      message: defaultProduct
        ? `Requesting B2B quotation and specifications for ${defaultProduct}.`
        : "",
    },
  });

  const handleFileChange = (file: File | null) => {
    setDrawingError(null);
    if (!file) {
      setDrawingFile(null);
      return;
    }
    if (file.size > MAX_DRAWING_BYTES) {
      setDrawingError("File must be 10 MB or smaller.");
      setDrawingFile(null);
      return;
    }
    const lower = file.name.toLowerCase();
    const ok = ALLOWED_DRAWING_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!ok) {
      setDrawingError(
        "Accepted formats: PDF, PNG, JPG, WEBP, DWG, DXF, STEP, STP, IGS."
      );
      setDrawingFile(null);
      return;
    }
    setDrawingFile(file);
  };

  const onSubmit = async (values: QuoteFormValues) => {
    if (drawingError) return;
    setSubmitState({ status: "submitting" });

    try {
      const formData = new FormData();
      Object.entries(values).forEach(([key, val]) => {
        if (typeof val === "string") {
          formData.append(key, val);
        }
      });
      if (drawingFile) {
        formData.append("drawing", drawingFile);
      }

      const response = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setSubmitState({
          status: "success",
          message:
            data.message ||
            "Your B2B enquiry has been received by Glint Innovation LLP.",
        });
        reset();
        setDrawingFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }

      if (response.status === 501 && data.code === "BACKEND_NOT_CONFIGURED") {
        setSubmitState({
          status: "unconfigured",
          message: data.error,
          snapshot: values,
          drawingName: drawingFile?.name,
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
          "Network error while sending your enquiry. Please verify your connection or reach us directly.",
      });
    }
  };

  const buildMailtoHref = (v: QuoteFormValues, drawingName?: string) => {
    const subject = encodeURIComponent(
      `B2B Quotation Request: ${v.productCategory} — ${v.companyName}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${v.fullName}`,
        `Company: ${v.companyName}`,
        `Email: ${v.email}`,
        `Phone / WhatsApp: ${v.phone}`,
        `Country: ${v.country}`,
        `Product Category: ${v.productCategory}`,
        `Estimated Quantity: ${v.estimatedQuantity}`,
        v.materialPreference ? `Material Preference: ${v.materialPreference}` : null,
        v.colourPreference ? `Colour Preference: ${v.colourPreference}` : null,
        v.hingeRequirement ? `Hinge Requirement: ${v.hingeRequirement}` : null,
        v.packagingRequirements ? `Packaging Requirements: ${v.packagingRequirements}` : null,
        v.oemRequirements ? `OEM Requirements: ${v.oemRequirements}` : null,
        drawingName ? `Drawing Attachment (attach manually): ${drawingName}` : null,
        "",
        "Message:",
        v.message,
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (v: QuoteFormValues, drawingName?: string) => {
    const text = encodeURIComponent(
      [
        `Hello ${company.legalName},`,
        `Quotation Enquiry from ${v.fullName} (${v.companyName}, ${v.country})`,
        `Category: ${v.productCategory} | Qty: ${v.estimatedQuantity}`,
        v.materialPreference ? `Material: ${v.materialPreference}` : null,
        v.colourPreference ? `Colour: ${v.colourPreference}` : null,
        v.hingeRequirement ? `Hinge: ${v.hingeRequirement}` : null,
        v.packagingRequirements ? `Packaging: ${v.packagingRequirements}` : null,
        v.oemRequirements ? `OEM: ${v.oemRequirements}` : null,
        drawingName ? `Drawing ready to share: ${drawingName}` : null,
        `Details: ${v.message}`,
      ]
        .filter(Boolean)
        .join("\n")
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
            B2B Quotation & OEM Brief
          </span>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#171717]">
            Request a Quotation
          </h2>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5A5A56]">
          Direct Response · {company.address.city}, {company.address.region}
        </span>
      </div>

      {submitState.status === "success" && (
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Enquiry Received</p>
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
                Ready to Send Directly
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#5A5A56]">
                {submitState.message}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pl-8">
            <a
              href={buildMailtoHref(submitState.snapshot, submitState.drawingName)}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#E76F36]"
            >
              <Mail className="h-3.5 w-3.5" />
              Send via Email
            </a>
            <a
              href={buildWhatsAppHref(submitState.snapshot, submitState.drawingName)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E76F36] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#d45d25]"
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
        {/* Buyer Details */}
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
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
              placeholder="+91 98765 43210"
              {...register("phone")}
              className={inputBase}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>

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
        </div>

        {/* Product Requirements */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="productCategory"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Product Selection *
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
              placeholder="e.g. 500 units / 1×20ft container"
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

        {/* Technical Preferences */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="materialPreference"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Material Preference
            </label>
            <input
              id="materialPreference"
              type="text"
              placeholder="e.g. Heavy-duty / Standard"
              {...register("materialPreference")}
              className={inputBase}
            />
          </div>

          <div>
            <label
              htmlFor="colourPreference"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Colour Preference
            </label>
            <input
              id="colourPreference"
              type="text"
              placeholder="e.g. Pure White / Matte Black"
              {...register("colourPreference")}
              className={inputBase}
            />
          </div>

          <div>
            <label
              htmlFor="hingeRequirement"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Hinge Requirement
            </label>
            <select
              id="hingeRequirement"
              {...register("hingeRequirement")}
              className={inputBase}
            >
              <option value="">Select hinge option</option>
              <option value="Soft-Close (Top-Fix)">Soft-Close (Top-Fix)</option>
              <option value="Soft-Close (Bottom-Fix)">Soft-Close (Bottom-Fix)</option>
              <option value="Quick-Release Soft-Close">Quick-Release Soft-Close</option>
              <option value="Standard Hinge">Standard Hinge</option>
              <option value="Heavy-Duty Commercial Bar">Heavy-Duty Commercial Bar</option>
              <option value="Custom / Advise">Custom / Advise</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="packagingRequirements"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              Packaging Requirements
            </label>
            <input
              id="packagingRequirements"
              type="text"
              placeholder="e.g. Individual retail box, bulk carton, palletized"
              {...register("packagingRequirements")}
              className={inputBase}
            />
          </div>

          <div>
            <label
              htmlFor="oemRequirements"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]"
            >
              OEM & Branding Requirements
            </label>
            <input
              id="oemRequirements"
              type="text"
              placeholder="Logo print, inserts, barcode label, or private-label notes"
              {...register("oemRequirements")}
              className={inputBase}
            />
          </div>
        </div>

        {/* Drawing / Reference File Upload */}
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]">
            Product Drawing / Reference Upload (Optional)
          </span>
          <div className="mt-2">
            {!drawingFile ? (
              <label
                htmlFor="drawing"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#171717]/25 bg-[#F6F4EF]/55 px-6 py-6 text-center transition-colors hover:border-[#E76F36] hover:bg-[#F6F4EF]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171717] shadow-xs">
                  <Paperclip className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-[#171717]">
                  Attach CAD, PDF, or product photo
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5A5A56]">
                  PDF, PNG, JPG, DWG, DXF, STEP, STP, IGS · Max 10 MB
                </span>
                <input
                  ref={fileInputRef}
                  id="drawing"
                  type="file"
                  accept={ALLOWED_DRAWING_EXTENSIONS.join(",")}
                  className="sr-only"
                  onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                />
              </label>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D9D9D5] bg-[#F6F4EF] px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="h-5 w-5 shrink-0 text-[#E76F36]" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#171717]">
                      {drawingFile.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#5A5A56]">
                      {(drawingFile.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDrawingFile(null);
                    setDrawingError(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  aria-label="Remove attached file"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
            {drawingError && (
              <p className="mt-1.5 text-xs text-red-600">{drawingError}</p>
            )}
          </div>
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
            placeholder="Share target market, pan shape references, packing instructions, or catalogue request details…"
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
                Validating…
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
