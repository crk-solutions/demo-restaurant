"use server";

import { getSupabase } from "@/lib/supabase";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "phone" | "message", string>>;
};

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "success", message: "Thank you! We'll get back to you soon." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!/^[+\d][\d\s-]{7,}$/.test(phone)) fieldErrors.phone = "Please enter a valid phone number.";
  if (message.length < 5) fieldErrors.message = "Please write a short message.";
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return {
      status: "error",
      message: "Our form isn't connected yet. Please message us on WhatsApp instead.",
    };
  }

  const { error } = await supabase.from("contact_messages").insert({
    name: name.slice(0, 100),
    phone: phone.slice(0, 30),
    email: email ? email.slice(0, 150) : null,
    message: message.slice(0, 2000),
  });

  if (error) {
    console.error("contact_messages insert failed:", error.message);
    return { status: "error", message: "Sorry, something went wrong. Please try WhatsApp or call us." };
  }

  return { status: "success", message: "Thank you! We'll get back to you soon." };
}
