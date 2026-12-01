"use client";

import { useState } from "react";
import { ShieldAlert, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { CONTACT } from "@/lib/site";

// Endpoint de un servicio de formularios (p. ej. Formspree: https://formspree.io/f/xxxxxxx).
// Si no está configurado, el formulario abre el cliente de correo con el mensaje ya redactado.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;

const inputCls =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) { setStatus("sent"); return; } // honeypot anti-bots

    const data = {
      nombre: String(fd.get("name") ?? "").trim(),
      empresa: String(fd.get("company") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      telefono: String(fd.get("phone") ?? "").trim(),
      mensaje: String(fd.get("message") ?? "").trim(),
    };

    if (!FORM_ENDPOINT) {
      const body = `Nombre: ${data.nombre}\nEmpresa: ${data.empresa}\nEmail: ${data.email}\nTeléfono: ${data.telefono}\n\n${data.mensaje}`;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        `Solicitud de evaluación — ${data.empresa || data.nombre}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _replyto: data.email, _subject: `Torrus — solicitud de ${data.nombre}` }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="mx-auto max-w-7xl px-4 md:px-8 py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading kicker="Contacto" title="¿Listo para saber qué tan seguro estás realmente?" />
          <p className="mt-4 text-lg text-muted-foreground">
            Agenda una consultoría inicial gratuita y descubre cómo un
            atacante vería tu organización.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-primary"><Mail className="h-4 w-4 text-primary" /> {CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-primary"><Phone className="h-4 w-4 text-primary" /> {CONTACT.phone}</a>
            <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> {CONTACT.city}</div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="relative rounded-2xl border border-border bg-card/60 p-6 md:p-8 space-y-4">
          {status === "sent" || status === "mailto" ? (
            <div className="text-center py-10" role="status">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary">
                <ShieldAlert className="h-6 w-6" />
              </div>
              {status === "sent" ? (
                <>
                  <h3 className="mt-4 text-xl font-semibold">Mensaje recibido</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Te contactaremos en menos de 24 horas.</p>
                </>
              ) : (
                <>
                  <h3 className="mt-4 text-xl font-semibold">Abrimos tu correo</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Envía el mensaje que se preparó. Si no se abrió, escríbenos a{" "}
                    <a className="text-primary" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                  </p>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nombre" name="name" required />
                <Field label="Empresa" name="company" />
                <Field label="Email" name="email" type="email" required />
                <Field label="Teléfono" name="phone" type="tel" />
              </div>
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <input name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                  Mensaje<span className="text-primary"> *</span>
                </label>
                <textarea id="message" name="message" required rows={4} maxLength={5000} className={inputCls} />
              </div>
              {status === "error" && (
                <p className="text-sm text-destructive">
                  No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos a {CONTACT.email}.
                </p>
              )}
              <button
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition disabled:opacity-50"
              >
                {status === "sending" ? "Enviando..." : "Solicitar evaluación"} <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">
        {label}{required && <span className="text-primary"> *</span>}
      </label>
      <input id={name} name={name} type={type} required={required} className={inputCls} />
    </div>
  );
}
