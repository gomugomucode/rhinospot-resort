"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { localDate } from "@/lib/dates";
import type { EventEnquiry } from "@/lib/booking";

type Errors = Partial<Record<keyof EventEnquiry | "form", string>>;
const eventTypes = ["Private party", "Family gathering", "Anniversary", "Birthday enquiry", "Group outing", "Other"];

function ErrorText({ id, message }: { id: string; message?: string }) {
  return message ? <small id={id} className="field-error" role="alert">{message}</small> : null;
}

export function EventForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [preview, setPreview] = useState<{ message: string; url: string } | null>(null);
  const version = useRef(0);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    const requestVersion = version.current;
    setErrors({});
    setPending(true);
    try {
      // Avoid downloading React Hook Form and Zod on a page that most guests only browse.
      const { eventSchema, eventMessage, whatsappUrl } = await import("@/lib/booking");
      const result = eventSchema.safeParse({
        name: data.get("name"), phone: data.get("phone"), event: data.get("event"),
        date: data.get("date"), guests: Number(data.get("guests")), requests: data.get("requests"),
      });
      if (requestVersion !== version.current) return;
      if (!result.success) {
        const next: Errors = {};
        for (const issue of result.error.issues) {
          const field = issue.path[0] as keyof EventEnquiry | undefined;
          if (field && !next[field]) next[field] = issue.message;
        }
        setErrors(next);
        return;
      }
      const message = eventMessage(result.data);
      setPreview({ message, url: whatsappUrl(message) });
    } catch {
      setErrors({ form: "Could not prepare your enquiry. Please try again." });
    } finally {
      setPending(false);
    }
  }

  return <div className="form-wrap">
    <form className="form-panel" aria-labelledby="event-form-title" onSubmit={submit} onChange={() => { version.current++; setPreview(null); }} noValidate>
      <h2 id="event-form-title">Plan a celebration.</h2>
      <div className="form-grid">
        <label>Name<input name="name" autoComplete="name" maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? "event-name" : undefined}/><ErrorText id="event-name" message={errors.name}/></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={24} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "event-phone" : undefined}/><ErrorText id="event-phone" message={errors.phone}/></label>
        <label>Event type<select name="event" defaultValue="Private party">{eventTypes.map(type => <option key={type}>{type}</option>)}</select><ErrorText id="event-type" message={errors.event}/></label>
        <label>Date<input name="date" type="date" min={localDate()} aria-invalid={!!errors.date} aria-describedby={errors.date ? "event-date" : undefined}/><ErrorText id="event-date" message={errors.date}/></label>
        <label className="span-all">Expected guests<input name="guests" type="number" min={1} max={100} defaultValue={2} aria-invalid={!!errors.guests} aria-describedby={errors.guests ? "event-guests" : undefined}/><ErrorText id="event-guests" message={errors.guests}/></label>
        <label className="span-all">Additional requirements<textarea name="requests" rows={4} maxLength={500} aria-invalid={!!errors.requests} aria-describedby={errors.requests ? "event-requests" : undefined}/><ErrorText id="event-requests" message={errors.requests}/></label>
      </div>
      {errors.form && <p className="field-error" role="alert">{errors.form}</p>}
      <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Preparing enquiry…" : "Review event enquiry"} <ArrowRight size={18}/></button>
    </form>
    {preview && <section className="enquiry-preview" aria-live="polite"><h3>Your event enquiry</h3><pre>{preview.message}</pre><a href={preview.url} target="_blank" rel="noreferrer" className="btn btn-primary"><MessageCircle size={18}/> Open WhatsApp</a></section>}
  </div>;
}
