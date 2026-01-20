import Link from "next/link";
import { getSiteContent } from "../lib/sanity";

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <>
      <section className="hero">
        <div>
          <span className="tagline">{content.site.tagline}</span>
          <h1>{content.site.name}</h1>
          <p>{content.site.heroHeadline}</p>
          <p>{content.home.intro}</p>
          <div className="cta-row">
            <Link className="button primary" href="/contact">{content.site.ctaPrimary}</Link>
            <Link className="button secondary" href="#solutions">{content.site.ctaSecondary}</Link>
          </div>
        </div>
        <div className="hero-panel">
          <h2>Precision tooling for storage operations</h2>
          <p>
            peaq orchestrates provisioning, monitoring, and cost transparency for Hitachi storage.
            Replace manual routines with smart automation and evidence-based decisions.
          </p>
          <div className="list">
            <span>• Automated volumes, replications, and policies</span>
            <span>• Visual root-cause analysis with anomaly detection</span>
            <span>• Cross-charging for clear cost accountability</span>
          </div>
        </div>
      </section>

      <section id="solutions" className="section">
        <h2 className="section-title">Solutions</h2>
        <div className="grid cols-3">
          {content.home.highlights.map((item) => (
            <article key={item.title} className="card">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <Link className="button secondary" href={item.href}>Learn more</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <h2 className="section-title">Governance-ready by default</h2>
          <p>
            From audit trails to compliance reporting, peaq makes storage governance measurable and
            repeatable across teams and geographies.
          </p>
        </div>
        <div className="card">
          <h3>Highlights</h3>
          <div className="list">
            <span>• Rapid deployment in hours, not weeks</span>
            <span>• Multi-tenant workflows for large teams</span>
            <span>• Secure automation with approval workflows</span>
            <span>• Performance analytics at any scale</span>
          </div>
        </div>
      </section>
    </>
  );
}
