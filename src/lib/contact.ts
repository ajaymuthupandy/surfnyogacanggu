/** Shared contact-form schema, used by the client form and the API route. */

export const packageOptions = ["Not sure yet", "Balance package", "Surf package", "Yogi package", "Custom stay"] as const;

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  package: string;
  dates: string;
  message: string;
  /** Honeypot: real users never fill this. */
  website?: string;
};

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: Partial<ContactInput>): FieldErrors {
  const e: FieldErrors = {};
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const message = (input.message ?? "").trim();
  if (!name) e.name = "Please tell us your name.";
  else if (name.length > 120) e.name = "Please keep your name under 120 characters.";
  if (!email) e.email = "Please enter your email address so we can reply.";
  else if (!EMAIL.test(email)) e.email = "That email address doesn’t look right. Check for typos, e.g. name@example.com.";
  if ((input.phone ?? "").length > 40) e.phone = "Please keep the phone number under 40 characters.";
  if (input.package && !packageOptions.includes(input.package as (typeof packageOptions)[number]))
    e.package = "Please choose a package from the list.";
  if ((input.dates ?? "").length > 120) e.dates = "Please keep this under 120 characters.";
  if (!message) e.message = "Please write a short message.";
  else if (message.length < 10) e.message = "Could you add a little more detail? At least 10 characters.";
  else if (message.length > 4000) e.message = "Please keep your message under 4,000 characters.";
  return e;
}
