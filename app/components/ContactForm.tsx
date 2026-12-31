"use client";
import type { FormEvent } from "react";
import { contact, templates } from "../content";
import { Icon } from "./Icon";

const field = "mt-1.5 block w-full rounded-lg border border-line bg-white px-4 py-3 font-normal text-ink transition-colors hover:border-brand";

/** No server needed: the answers become a WhatsApp message the visitor sends themself. */
export function ContactForm() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hello Commerce Desk BD, I would like a price.\nName: ${data.get("name")}\nI sell: ${data.get("sells")}\nI need: ${data.get("needs")}`;
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  return (
    <form onSubmit={send} className="card grid gap-5 p-6 shadow-[0_30px_60px_-36px_rgb(15_42_36/0.45)] sm:p-8">
      <label className="font-semibold">Your name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="font-semibold">What do you sell?
        <select name="sells" className={field}>
          {[...templates.map((x) => x.title), "Something else"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label className="font-semibold">What do you need?<textarea name="needs" required rows={3} placeholder="For example: online store and POS for one shop" className={`${field} placeholder:text-muted`} /></label>
      <button className="btn btn-sun text-lg"><Icon name="whatsapp" className="size-6" />Send on WhatsApp</button>
    </form>
  );
}
