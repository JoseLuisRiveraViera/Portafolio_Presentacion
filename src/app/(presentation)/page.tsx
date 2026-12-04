import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Focus, Github, GraduationCap, Lightbulb, Linkedin, TrendingUp, UsersRound } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ProjectEntry } from "@/components/project-entry";
import { RevealWords } from "@/components/reveal-words";
import { socialLinks } from "@/lib/portfolio";
import { getProjects } from "@/lib/portfolio-content";
import { getLocale } from "@/lib/server-locale";
import { messages } from "@/lib/messages";
import { authorName, siteUrl } from "@/lib/site";
// A static import gives the portrait a content hash (replacing the file refreshes every cache) and a blur placeholder.
import portrait from "../../../public/imagenes/yo.jpg";

const technologies = ["TypeScript", "JavaScript", "React", "Next.js", "Flutter", "Dart", "Node.js", "Express", "PHP", "Laravel", "PostgreSQL", "MySQL", "Git"];
const approachIcons = [Lightbulb, TrendingUp, UsersRound, Focus];
const displayUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return <p className="section-eyebrow" data-reveal="copy"><span aria-hidden="true">{index}</span>{label}</p>;
}

const headingPeriod = <span className="heading-accent">.</span>;

export default async function PortfolioPage() {
  const locale = await getLocale();
  const t = messages[locale];
  const projects = getProjects(locale);
  // Structured data for search engines: public profile only (no contact details or location).
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "JLRV.dev", inLanguage: locale, publisher: { "@id": `${siteUrl}/#person` } },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: authorName,
        url: `${siteUrl}/`,
        image: `${siteUrl}/imagenes/yo.jpg`,
        jobTitle: t.metadata.jobTitle,
        description: t.hero.description,
        sameAs: [socialLinks.linkedin, socialLinks.github],
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Tecnológica de la Costa" },
        knowsAbout: technologies,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="page-width hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="availability"><span aria-hidden="true" />{t.hero.availability}</p>
          <h1 id="hero-title">
            <span className="hero-line"><span>José Luis</span></span>{" "}
            <span className="hero-line hero-line--signature"><span>Rivera Viera.</span></span>
          </h1>
          <p className="hero-role">{t.hero.role}</p>
          <p className="hero-description">{t.hero.description}</p>
          <div className="hero-actions">
            <Link href="#projects" className="primary-link">{t.hero.projects} <ArrowDownRight size={18} aria-hidden="true" /></Link>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="secondary-link"><Linkedin size={17} aria-hidden="true" /> {t.hero.connect} <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="hero-person">
          <div className="hero-portrait-frame">
            <div className="hero-portrait">
              <Image src={portrait} alt="José Luis Rivera Viera" fill preload placeholder="blur" sizes="(max-width: 760px) 92vw, 360px" className="object-cover" />
            </div>
          </div>
          <figcaption className="hero-location">
            <span>{t.hero.portraitCaption}</span>
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label={t.hero.github}><Github size={18} aria-hidden="true" /></a>
          </figcaption>
        </figure>
        <dl className="hero-facts" aria-label={t.hero.factsLabel}>
          {t.hero.facts.map((fact, index) => (
            <div key={fact.label} data-reveal="copy" data-reveal-delay={index * 45}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
          ))}
        </dl>
      </section>

      <section id="projects" className="page-width projects-section" aria-labelledby="projects-title">
        <div className="section-heading">
          <div>
            <SectionEyebrow index="01" label={t.projects.eyebrow} />
            <h2 id="projects-title" data-reveal="words"><RevealWords text={t.projects.heading} suffix={headingPeriod} /></h2>
          </div>
          <p data-reveal="copy" data-reveal-delay={120}>{t.projects.intro} <br />{t.projects.selection}</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectEntry key={project.title} project={project} locale={locale} index={index} />)}
          {/* Para imagenes
            {/* --- NUEVO PROYECTO 4 (CON MODAL) --- 
            <Card className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative w-full h-48 bg-muted">
                 {/* Reemplaza con la imagen principal del proyecto *
                 <Image 
                  src="/imagenes/novasense-presentation.png" 
                  alt="Dashboard Admin" 
                  fill 
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Nova-Sense</CardTitle>
                <CardDescription>Panel de Monitoreo sobre calidad del agua</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Sistema integral de Monitoreo con datos sobre calidad del agua en gráficos en tiempo real. Haz click para ver la galería.
                </p>
              </CardContent>
              <CardFooter>
                {/* Aquí usamos el componente ProjectModal *
                <ProjectModal 
                  title="Dashboard Administrativo"
                  description="Vista detallada de los módulos de ventas, usuarios y reportes."
                  images={[
                    "/imagenes/novasense-presentation-2.png",
                    "/imagenes/novasense-dashboard.png",
                    "/imagenes/novasense-map.png",
                    "/imagenes/novasense-alerts.png",
                    "/imagenes/novasense-statistics.png",
                    "/imagenes/novasense-chat.png"
                  ]}
                />
              </CardFooter>
            </Card>

            {/* --- NUEVO PROYECTO 5 (CON MODAL) --- *
            <Card className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative w-full h-48 bg-muted">
                 {/* Reemplaza con la imagen principal del proyecto *
                 <Image 
                  src="/imagenes/echo-presentationn.png" 
                  alt="App Móvil" 
                  fill 
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Delivery App</CardTitle>
                <CardDescription>Aplicación Móvil</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Prototipo de aplicación de delivery con seguimiento en tiempo real y pasarela de pagos.
                </p>
              </CardContent>
              <CardFooter>
                {/* Aquí usamos el componente ProjectModal *
                <ProjectModal 
                  title="Delivery App UI"
                  description="Recorrido por las pantallas principales: Login, Menú y Tracking."
                  images={[
                    "/imagenes/proyecto5-1.png",
                    "/imagenes/proyecto5-2.png",
                    "/imagenes/proyecto5-3.png"
                  ]}
                />
              </CardFooter>
            </Card> */}
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-title">
        <div className="page-width about-content">
          <div className="about-layout">
            <div className="about-copy">
              <SectionEyebrow index="02" label={t.about.eyebrow} />
              <h2 id="about-title" data-reveal="words"><RevealWords text={t.about.heading} suffix={headingPeriod} /></h2>
              {t.about.paragraphs.map((paragraph, index) => <p key={paragraph} data-reveal="copy" data-reveal-delay={80 + index * 50}>{paragraph}</p>)}
              <div className="about-socials" data-reveal="copy" data-reveal-delay={140}>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="secondary-link secondary-link--compact"><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="secondary-link secondary-link--compact"><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="about-practice">
              <ul className="approach-list" aria-label={t.about.strengthsLabel}>
                {t.about.strengths.map((strength, index) => {
                  const Icon = approachIcons[index];
                  return (
                    <li key={strength.title} data-reveal="copy" data-reveal-delay={index * 45}>
                      <span className="approach-icon"><Icon size={19} aria-hidden="true" /></span>
                      <div><h3>{strength.title}</h3><p>{strength.description}</p></div>
                    </li>
                  );
                })}
              </ul>
              <div className="technology-block" data-reveal="copy">
                <h3 className="technology-heading">{t.about.technologies}</h3>
                <ul className="technology-list">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              </div>
            </div>
          </div>

          <section className="experience-education" aria-labelledby="background-title">
            <div className="section-heading">
              <div>
                <SectionEyebrow index="03" label={t.about.backgroundEyebrow} />
                <h3 id="background-title" data-reveal="words"><RevealWords text={t.about.background} suffix={headingPeriod} /></h3>
              </div>
            </div>
            <div className="background-columns">
              <div className="experience-list">
                <h4 className="background-column-title"><BriefcaseBusiness size={17} aria-hidden="true" />{t.about.experience}</h4>
                <div className="timeline">
                  {t.about.jobs.map((job) => (
                    <article className="experience-item" key={job.title} data-reveal="copy">
                      <p className="experience-date">{job.date}</p>
                      <h5>{job.title}</h5>
                      <p className="experience-role">{job.role}</p>
                      <ul className="experience-points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    </article>
                  ))}
                </div>
              </div>
              <div className="education-list">
                <h4 className="background-column-title"><GraduationCap size={18} aria-hidden="true" />{t.about.education}</h4>
                <div className="timeline">
                  {t.about.studies.map((study) => (
                    <article className="education-item" key={study.title} data-reveal="copy">
                      <p className="experience-date">{study.date}</p>
                      <h5>{study.title}</h5>
                      <p className="education-school">{study.school}</p>
                      <p className="education-description">{study.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="page-width contact-layout">
          <div className="contact-copy">
            <SectionEyebrow index="04" label={t.contact.eyebrow} />
            <h2 id="contact-title" data-reveal="words"><RevealWords text={t.contact.question} /><br /><span className="heading-accent"><RevealWords text={t.contact.heading} /></span></h2>
            <p className="contact-intro" data-reveal="copy" data-reveal-delay={100}>{t.contact.intro}<br />{t.contact.description}</p>
            <p className="contact-channels-label" data-reveal="copy" data-reveal-delay={120}>{t.contact.channels}</p>
            <ul className="contact-channels" data-reveal="copy" data-reveal-delay={140}>
              <li>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="contact-channel" aria-label={`LinkedIn (${t.common.newTab})`}>
                  <span className="contact-channel-icon"><Linkedin size={18} aria-hidden="true" /></span>
                  <span className="contact-channel-text"><strong>LinkedIn</strong><span>{displayUrl(socialLinks.linkedin)}</span></span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="contact-channel" aria-label={`GitHub (${t.common.newTab})`}>
                  <span className="contact-channel-icon"><Github size={18} aria-hidden="true" /></span>
                  <span className="contact-channel-text"><strong>GitHub</strong><span>{displayUrl(socialLinks.github)}</span></span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
          <div className="contact-card" data-reveal="copy" data-reveal-delay={80}>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
