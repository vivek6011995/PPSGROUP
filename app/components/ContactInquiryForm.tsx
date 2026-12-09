"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

export type ContactFormOption = {
  label: string;
  value: string;
};

type ContactFormFieldBase = {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  columnClass?: string;
};

export type ContactFormField = ContactFormFieldBase &
  (
    | { type: "text" | "email" | "tel" }
    | { type: "select"; options: ContactFormOption[] }
    | { type: "textarea"; rows?: number }
  );

function ContactFormSelect({
  field,
  value,
  invalid,
  onChange,
}: {
  field: ContactFormFieldBase & { type: "select"; options: ContactFormOption[] };
  value: string;
  invalid: boolean;
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedOption = field.options.find((option) => option.value === value);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen]);

  const chooseOption = (index: number) => {
    const option = field.options[index];
    if (!option) return;
    onChange(option.value);
    setActiveIndex(index);
    setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        const selectedIndex = field.options.findIndex((option) => option.value === value);
        setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
        setIsOpen(true);
        return;
      }

      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + direction + field.options.length) % field.options.length);
    } else if (event.key === "Home" && isOpen) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && isOpen) {
      event.preventDefault();
      setActiveIndex(field.options.length - 1);
    } else if ((event.key === "Enter" || event.key === " ") && isOpen) {
      event.preventDefault();
      chooseOption(activeIndex);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className="contact-select" ref={dropdownRef}>
      <input type="hidden" name={field.name} value={value} />
      <button
        aria-activedescendant={isOpen ? `${field.id}-option-${activeIndex}` : undefined}
        aria-controls={`${field.id}-listbox`}
        aria-describedby={invalid ? `${field.id}-error` : undefined}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-invalid={invalid}
        aria-labelledby={`${field.id}-label`}
        aria-required={field.required || undefined}
        className="form-control contact-select-trigger"
        data-select-id={field.id}
        data-select-value={value}
        id={field.id}
        onClick={() => {
          const selectedIndex = field.options.findIndex((option) => option.value === value);
          setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
          setIsOpen((open) => !open);
        }}
        onKeyDown={handleKeyDown}
        role="combobox"
        type="button"
      >
        <span className={selectedOption ? "" : "contact-select-placeholder"}>
          {selectedOption?.label ?? field.placeholder ?? "Please select"}
        </span>
        <span className="contact-select-chevron" aria-hidden="true" />
      </button>
      {isOpen ? (
        <div
          className="contact-select-options"
          id={`${field.id}-listbox`}
          role="listbox"
          aria-labelledby={`${field.id}-label`}
        >
          {field.options.map((option, index) => (
            <button
              aria-selected={option.value === value}
              className={`contact-select-option${index === activeIndex ? " is-active" : ""}`}
              id={`${field.id}-option-${index}`}
              key={option.value}
              onClick={() => chooseOption(index)}
              role="option"
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
      {invalid ? (
        <span className="contact-select-error" id={`${field.id}-error`}>
          Please choose an option.
        </span>
      ) : null}
    </div>
  );
}

export default function ContactInquiryForm({
  fields,
  submitLabel = "Send your enquiry",
  className = "contact-form",
}: {
  fields: ContactFormField[];
  submitLabel?: string;
  className?: string;
}) {
  const [selectValues, setSelectValues] = useState<Record<string, string>>({});
  const [invalidSelectIds, setInvalidSelectIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [submissionError, setSubmissionError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const missingFields = fields.filter(
      (field) => field.type === "select" && field.required && !selectValues[field.name],
    );

    if (missingFields.length > 0) {
      setInvalidSelectIds(missingFields.map((field) => field.id));
      event.currentTarget
        .querySelector<HTMLButtonElement>(`[data-select-id="${missingFields[0].id}"]`)
        ?.focus();
      return;
    }

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setIsSubmitting(true);
    setSubmissionMessage("");
    setSubmissionError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We could not send your enquiry.");
      }

      form.reset();
      setSelectValues({});
      setInvalidSelectIds([]);
      setSubmissionMessage(result.message || "Your enquiry has been sent.");
    } catch (error) {
      setSubmissionError(true);
      setSubmissionMessage(
        error instanceof Error ? error.message : "We could not send your enquiry. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className={className}
      onSubmit={handleSubmit}
    >
      <div className="row">
        {fields.map((field) => (
          <div
            className={`form-group ${field.columnClass ?? "col-lg-12"}`}
            key={field.id}
          >
            <label id={`${field.id}-label`} htmlFor={field.id}>
              {field.label}
              {field.required ? "*" : ""}
            </label>
            {field.type === "select" ? (
              <ContactFormSelect
                field={field}
                value={selectValues[field.name] ?? ""}
                invalid={invalidSelectIds.includes(field.id)}
                onChange={(value) => {
                  setSelectValues((current) => ({ ...current, [field.name]: value }));
                  setInvalidSelectIds((current) => current.filter((id) => id !== field.id));
                }}
              />
            ) : field.type === "textarea" ? (
              <textarea
                className="form-control"
                id={field.id}
                name={field.name}
                placeholder={field.placeholder}
                required={field.required}
                rows={field.rows ?? 4}
              />
            ) : (
              <input
                className="form-control"
                id={field.id}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                required={field.required}
              />
            )}
          </div>
        ))}
        <div className="form-btn col-12 text-end">
          <button className="th-btn bg-theme" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : submitLabel}
          </button>
        </div>
      </div>
      {submissionMessage ? (
        <p className="form-note mb-0 mt-3" role={submissionError ? "alert" : "status"}>
          {submissionMessage}
        </p>
      ) : null}
    </form>
  );
}