import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { copy } from "@/data/content/es";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section className="content-section section-anchor" id="sobre-mi" aria-labelledby="about-title">
      <div className="container about-layout">
        <Reveal className="about-heading">
          <SectionTitle
            id="about-title"
            eyebrow={copy.about.eyebrow}
            title={copy.about.title}
            description={copy.about.description}
          />
          <div className="about-location">
            <span className="location-icon"><span /></span>
            <span>{profile.location}</span>
          </div>
        </Reveal>
        <Reveal className="about-body" delay={100}>
          {copy.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="about-cards">
            {copy.about.cards.map((card) => (
              <article className="about-note" key={card.number}>
                <span className="about-note-number">{card.number}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
