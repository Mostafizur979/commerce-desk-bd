"use client";
import type { FormEvent } from "react";
import { contact, templates } from "../content";

const field = "mt-1.5 block w-full rounded-lg border border-line bg-white px-4 py-3 font-normal text-ink";

/** No server needed: the answers become a WhatsApp message the visitor sends themself. */
export function ContactForm() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hello Commerce Desk BD, I would like a price.\nName: ${data.get("name")}\nI sell: ${data.get("sells")}\nI need: ${data.get("needs")}`;
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  return (
    <form onSubmit={send} className="grid gap-5 rounded-2xl bg-white p-6 text-ink sm:p-8">
      <label className="font-semibold">Your name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="font-semibold">What do you sell?
        <select name="sells" className={field}>
          {[...templates.map((x) => x.title), "Something else"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label className="font-semibold">What do you need?<textarea name="needs" required rows={3} placeholder="For example: online store and POS for one shop" className={`${field} placeholder:text-muted`} /></label>
      <button className="rounded-lg bg-brand px-6 py-3.5 text-lg font-semibold text-white hover:bg-deep">Send on WhatsApp</button>
    </form>
  );
}
