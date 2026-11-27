import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { Icon } from "@/components/icons";
import { copy } from "@/data/content/es";
import { profile } from "@/data/profile";

export function ContactSection() {
  const hasContactDetails = Boolean(
    profile.email || profile.linkedInUrl || profile.githubUrl || profile.cvUrl,
  );

  return (
    <section
      className="contact-section section-anchor"
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className="contact-glow" aria-hidden="true" />
      <div className="container contact-layout">
        <Reveal className="contact-copy">
          <SectionTitle
            id="contact-title"
            eyebrow={copy.contact.eyebrow}
            title={copy.contact.title}
            description={copy.contact.description}
          />
          <span className="contact-location">
            <Icon name="location" />
            {profile.location}
          </span>
        </Reveal>
        <div className="contact-card">
          {profile.email ? (
            <a className="contact-link" href={`mailto:${profile.email}`}>
              <span className="contact-icon"><Icon name="mail" /></span>
              <span className="contact-link-copy">
                <small>{copy.contact.emailLabel}</small>
                <strong>{profile.email}</strong>
              </span>
              <Icon name="arrow-up-right" />
            </a>
          ) : null}
          {profile.linkedInUrl ? (
            <a
              className="contact-link"
              href={profile.linkedInUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon contact-letter-icon" aria-hidden="true">in</span>
              <span className="contact-link-copy">
                <small>{copy.contact.linkedInLabel}</small>
                <strong>Perfil profesional</strong>
              </span>
              <Icon name="arrow-up-right" />
            </a>
          ) : null}
          {profile.githubUrl ? (
            <a
              className="contact-link"
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon contact-letter-icon" aria-hidden="true">gh</span>
              <span className="contact-link-copy">
                <small>{copy.contact.githubLabel}</small>
                <strong>github.com/alexiscjscab</strong>
              </span>
              <Icon name="arrow-up-right" />
            </a>
          ) : null}
          {profile.cvUrl ? (
            <a className="contact-link" href={profile.cvUrl} download>
              <span className="contact-icon"><Icon name="download" /></span>
              <span className="contact-link-copy">
                <small>{copy.contact.cvLabel}</small>
                <strong>Descargar PDF</strong>
              </span>
              <Icon name="arrow-down" />
            </a>
          ) : null}
          {!hasContactDetails ? (
            <p className="contact-pending" role="status">{copy.contact.unavailable}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
