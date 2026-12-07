/**
 * Appointment request validation, shared by the form (client) and the API
 * route (server) so both enforce exactly the same rules.
 */

import { serviceOptions } from "@/config/services";

export const contactMethods = ["Phone call", "WhatsApp", "Email"];

const LIMITS = { name: 80, email: 120, message: 600 };

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

/** Accepts Indian mobile/landline numbers with or without +91 / 0 prefix. */
export function normalisePhone(raw) {
  const digits = clean(raw).replace(/[\s\-().]/g, "");
  const match = digits.match(/^(?:\+?91|0)?([6-9]\d{9}|[1-5]\d{9})$/);
  return match ? `+91${match[1]}` : null;
}

function todayInIndia() {
  // YYYY-MM-DD in Asia/Kolkata, so "today" means the clinic's today.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function validateAppointment(input) {
  const data = {
    name: clean(input.name),
    phone: clean(input.phone),
    email: clean(input.email),
    date: clean(input.date),
    service: clean(input.service),
    contactMethod: clean(input.contactMethod),
    message: clean(input.message),
  };
  const errors = {};

  if (data.name.length < 2) errors.name = "Please enter your full name.";
  else if (data.name.length > LIMITS.name) errors.name = "Please keep your name under 80 characters.";

  const phone = normalisePhone(data.phone);
  if (!data.phone) errors.phone = "Please enter a phone number so the clinic can reach you.";
  else if (!phone) errors.phone = "That number doesn't look right. Try a 10-digit Indian number, e.g. 98765 43210.";

  if (data.email) {
    if (data.email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
      errors.email = "Please check the email address, or leave it blank.";
    }
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    errors.date = "Please choose a preferred date.";
  } else if (data.date < todayInIndia()) {
    errors.date = "Please choose today or a later date.";
  }

  if (!serviceOptions.includes(data.service)) errors.service = "Please choose what you'd like to come in for.";

  if (!contactMethods.includes(data.contactMethod)) {
    errors.contactMethod = "Please choose how you'd like to be contacted.";
  } else if (data.contactMethod === "Email" && !data.email) {
    errors.email = "Add your email address, or choose another way to be contacted.";
  }

  if (data.message.length > LIMITS.message) errors.message = "Please keep your message under 600 characters.";

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { ...data, phone: phone || data.phone },
  };
}

export const messageLimit = LIMITS.message;
