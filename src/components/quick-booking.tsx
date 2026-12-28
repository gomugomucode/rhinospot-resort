"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { localDate } from "@/lib/dates";
import type { Stay } from "@/lib/booking";

type Errors = Partial<Record<keyof Stay | "form", string>>;
const nums = (max: number, min = 0) => Array.from({ length: max - min + 1 }, (_, i) => i + min);

export function QuickBooking() {
  const [checkIn, setCheckIn] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const today = localDate();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setErrors({});
    try {
      // Only download the full schema and message generator when someone enquires.
      const { staySchema, stayMessage, whatsappUrl } = await import("@/lib/booking");
      const result = staySchema.safeParse({
        checkIn: form.get("checkIn"), checkOut: form.get("checkOut"),
        adults: Number(form.get("adults")), children: Number(form.get("children")),
      });
      if (!result.success) {
        const fields: Errors = {};
        for (const issue of result.error.issues) {
          const key = issue.path[0] as keyof Stay | undefined;
          if (key && !fields[key]) fields[key] = issue.message;
        }
        setErrors(fields);
        return;
      }
      window.location.assign(whatsappUrl(stayMessage(result.data)));
    } catch {
      setErrors({ form: "Could not open the enquiry. Please try again or use the WhatsApp contact link." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="quick-booking" aria-labelledby="quick-booking-title" onSubmit={submit} noValidate>
      <label htmlFor="quick-in"><span>Check-in</span><input id="quick-in" name="checkIn" type="date" min={today} required value={checkIn} onChange={e => setCheckIn(e.target.value)} aria-invalid={!!errors.checkIn} aria-describedby={errors.checkIn ? "quick-in-error" : undefined}/>{errors.checkIn && <small id="quick-in-error" className="field-error" role="alert">{errors.checkIn}</small>}</label>
      <label htmlFor="quick-out"><span>Check-out</span><input id="quick-out" name="checkOut" type="date" min={checkIn && checkIn >= today ? checkIn : today} required aria-invalid={!!errors.checkOut} aria-describedby={errors.checkOut ? "quick-out-error" : undefined}/>{errors.checkOut && <small id="quick-out-error" className="field-error" role="alert">{errors.checkOut}</small>}</label>
      <label htmlFor="quick-adults"><span>Adults</span><select id="quick-adults" name="adults" defaultValue={2}>{nums(12, 1).map(n => <option key={n} value={n}>{n} {n === 1 ? "adult" : "adults"}</option>)}</select></label>
      <label htmlFor="quick-children"><span>Children</span><select id="quick-children" name="children" defaultValue={0}>{nums(10).map(n => <option key={n} value={n}>{n} {n === 1 ? "child" : "children"}</option>)}</select></label>
      <button className="btn btn-primary" type="submit" disabled={pending}><MessageCircle size={19} aria-hidden="true"/> {pending ? "Preparing enquiry…" : "Enquire on WhatsApp"}</button>
      {errors.form && <p className="quick-booking-note field-error" role="alert">{errors.form}</p>}
      <p className="quick-booking-note">Opens WhatsApp with your stay details. Send the message there to request availability and rates.</p>
    </form>
  );
}
