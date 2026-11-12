import { useState, type FormEvent } from "react";
import { ArrowUpRight, Download, Eye, FileText, Github, Linkedin, Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { contact, navLinks, profile } from "@/content/portfolio";
import { buildMailto, contactSchema, sendViaWeb3Forms, type ContactInput } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { btnGhost, btnPrimary, Reveal, SectionHeading, SocialLinks } from "./primitives";

export function ResumeCTA() {
  return (
    <section id="resume" className="relative px-4 py-20 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <div className="gradient-border relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-16">
          <div className="absolute inset-0 -z-10 bg-brand opacity-[0.14]" />
          <div className="glass absolute inset-0 -z-10" />
          <span className="animate-spin-slow pointer-events-none absolute -top-32 -left-32 h-72 w-72 rounded-full border border-dashed border-cyan/30" />
          <span className="animate-spin-slow pointer-events-none absolute -right-24 -bottom-24 h-60 w-60 rounded-full border border-dashed border-violet/40" />
          <FileText className="animate-float-y mx-auto h-12 w-12 text-cyan" />
          <h2 className="font-display mx-auto mt-6 max-w-2xl text-4xl leading-tight font-bold text-balance sm:text-5xl">
            Let's Take a Look at <span className="text-gradient">My Resume</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            Explore my technical skills, projects, education, and journey in Data Analytics.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(btnGhost, "w-full sm:w-auto")}
            >
              <Eye className="h-4 w-4" />
              View My Resume
            </a>
            <a href={profile.resumeUrl} download className={cn(btnPrimary, "w-full sm:w-auto")}>
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

type Errors = Partial<Record<keyof ContactInput, string>>;

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);
    try {
      const sent = await sendViaWeb3Forms(contact.web3formsAccessKey, parsed.data);
      if (sent) {
        toast.success("Message sent!", { description: "Thanks for reaching out — I'll reply soon." });
        form.reset();
      } else {
        window.location.href = buildMailto(contact.email, parsed.data);
        toast("Opening your email app…", { description: "Your message has been prefilled." });
      }
    } catch (err) {
      toast.error("Couldn't send your message", {
        description: err instanceof Error ? err.message : "Please try again or email me directly.",
      });
    } finally {
      setSending(false);
    }
  };

  const channels = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
    { label: "LinkedIn", value: contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: contact.linkedin, icon: Linkedin },
    { label: "GitHub", value: contact.github.replace(/^https?:\/\//, ""), href: contact.github, icon: Github },
  ];

  return (
    <section id="contact" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's <span className="text-gradient">Connect</span></>}
          description="Have an opportunity, project, or idea? I'd love to connect and discuss how data can create meaningful impact."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="space-y-4">
            {channels.map(({ label, value, href, icon: Icon }, i) => (
              <Reveal key={label} delay={i * 80}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-glow"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent transition-colors group-hover:bg-brand">
                    <Icon className="h-5 w-5 text-cyan transition-colors group-hover:text-primary-foreground" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs tracking-widest text-muted-foreground uppercase">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="glass gradient-border space-y-5 rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field name="name" label="Name" placeholder="Your name" error={errors.name} autoComplete="name" />
                <Field name="email" label="Email" type="email" placeholder="you@company.com" error={errors.email} autoComplete="email" />
              </div>
              <Field name="subject" label="Subject" placeholder="What's this about?" error={errors.subject} />
              <Field name="message" label="Message" placeholder="Tell me about the opportunity or idea…" error={errors.message} textarea />
              <button type="submit" disabled={sending} className={cn(btnPrimary, "w-full disabled:opacity-70 sm:w-auto")}>
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {sending ? "Sending…" : "Send Message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  error,
  textarea,
  ...rest
}: {
  name: keyof ContactInput;
  label: string;
  error?: string | undefined;
  textarea?: boolean;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  const cls = cn(
    "w-full rounded-xl border bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground/60 transition-all outline-none focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20",
    error ? "border-destructive/70" : "border-input",
  );
  const id = `contact-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} name={name} rows={5} maxLength={2000} className={cn(cls, "resize-none")} aria-invalid={!!error} {...rest} />
      ) : (
        <input id={id} name={name} maxLength={255} className={cls} aria-invalid={!!error} {...rest} />
      )}
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-border px-4 pt-16 pb-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#home" className="font-display text-3xl font-extrabold">
              {profile.logo}
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Designed & Built by {profile.name}
            </p>
            <SocialLinks className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <p className="mb-4 font-mono text-xs tracking-[0.25em] text-cyan uppercase">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3">
              {navLinks.map((l, i) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="footer-link group text-sm text-muted-foreground">
                    <span className="footer-link-index font-mono text-[10px] text-muted-foreground/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label}
                    <ArrowUpRight className="footer-link-arrow h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-14 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © 2026 {profile.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
