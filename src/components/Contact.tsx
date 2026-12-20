import { useState, type FormEvent } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { contact } from "@/constants/contact";
import { useLang } from "@/i18n/useLang";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export const Contact = () => {
  const { t } = useLang();
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState(false);

  const update = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setStatus(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `[YoaDevOps Consulting] ${t.contact.emailSubject} — ${form.name.trim()}`,
    );
    const body = encodeURIComponent(
      `${t.contact.nameLabel}: ${form.name.trim()}\n` +
        `${t.contact.emailLabel}: ${form.email.trim()}\n\n` +
        `${t.contact.messageLabel}:\n${form.message.trim()}`,
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8" id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Columna Izquierda: Información y Redes */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl uppercase">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-slate-400 text-sm leading-6">
            {t.contact.description}
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 text-slate-300 hover:text-cyan-300 transition group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-cyan-400 group-hover:bg-cyan-500/10">
                <FaEnvelope />
              </span>
              <span className="text-sm font-medium">{contact.email}</span>
            </a>

            <a
              href="https://linkedin.com/in/yoancarlos"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-slate-300 hover:text-cyan-300 transition group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-cyan-400 group-hover:bg-cyan-500/10">
                <FaLinkedin />
              </span>
              <span className="text-sm font-medium">{contact.linkedin}</span>
            </a>

            <a
              href="https://github.com/yclicourt"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-slate-300 hover:text-cyan-300 transition group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-cyan-400 group-hover:bg-cyan-500/10">
                <FaGithub />
              </span>
              <span className="text-sm font-medium">{contact.github}</span>
            </a>

            <a
              href={`https://wa.me/5351877879?text=${encodeURIComponent(t.contact.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-slate-300 hover:text-green-400 transition group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-green-400 group-hover:bg-green-500/10">
                <FaWhatsapp />
              </span>
              <span className="text-sm font-medium">{contact.whatsapp}</span>
            </a>
          </div>
        </div>

        {/* Columna Derecha: Formulario Estilo Tarjeta */}
        <div className="rounded-2xl border border-white/10 bg-linear-to-br from-slate-800/50 via-slate-900/50 to-[#030914]/50 p-8 shadow-xl backdrop-blur">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
              >
                {t.contact.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
              >
                {t.contact.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 shadow-lg shadow-cyan-400/20"
            >
              {t.contact.send}
            </button>

            <p className="text-center text-xs text-slate-500">
              {t.contact.formNote}
            </p>
            {status && (
              <p role="status" className="text-center text-xs text-cyan-300">
                {t.contact.formStatus} {contact.email}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
