import Link from "next/link";
import CompanyDirectoryLogo from "@/components/companies/CompanyDirectoryLogo";
import { listPublicCompanies, type CompanyDTO } from "@/lib/company-service";

export const dynamic = "force-dynamic";

type DirectoryCompany = {
  id: string;
  name: string;
  slug: string;
  legalName: string;
  tagline: string;
  description: string;
  logo: string;
  theme: "rfc" | "smartcycle" | "bcu";
  sectors: string[];
  projectCount: number;
};

function directoryTheme(company: CompanyDTO): DirectoryCompany["theme"] {
  const identity = `${company.slug} ${company.shortName}`.toLowerCase();
  if (identity.includes("rfc") || identity.includes("ready-food")) return "rfc";
  if (identity.includes("smartcycle")) return "smartcycle";
  return "bcu";
}

function toDirectoryCompany(company: CompanyDTO): DirectoryCompany {
  return {
    id: company.id,
    name: company.name,
    slug: company.slug,
    legalName: company.name,
    tagline: company.summary,
    description: company.description,
    logo: company.logoUrl || "/brands/bcu-logo.png",
    theme: directoryTheme(company),
    sectors: company.industry.split(",").map((sector) => sector.trim()).filter(Boolean),
    projectCount: company.related.projects,
  };
}

export default async function CompaniesPage() {
  const companies = (await listPublicCompanies()).map(toDirectoryCompany);

  return (
    <>
      <section className="companies-page-hero">
        <div className="companies-page-hero__grid" />
        <div className="companies-page-hero__glow" />
        <div className="section-container companies-page-hero__content">
          <p className="section-kicker">Our Companies</p>
          <h1>Independent companies.<span>One shared vision.</span></h1>
          <p>BCU presents a portfolio of business initiatives and ventures working across sectors identified in its Memorandum of Association, including food systems, technology, agriculture and infrastructure.</p>
        </div>
      </section>

      <section className="companies-directory section">
        <div className="section-container">
          <div className="companies-directory__intro">
            <div className="section-heading">
              <p className="section-kicker">BCU Portfolio</p>
              <h2>Built to lead<br /><span>different industries.</span></h2>
            </div>
            <p>The businesses and ventures presented here have their own market focus, products and operating activities. Their appearance in this portfolio describes BCU’s business ecosystem; it does not, by itself, establish a parent-subsidiary, shareholding or 100% ownership relationship.</p>
          </div>

          <div className="companies-directory__grid">
            {companies.map((company, index) => (
              <article key={company.id} className={`company-directory-card company-directory-card--${company.theme}`}>
                <div className="company-directory-card__glow" />
                <div className="company-directory-card__header"><span>{String(index + 1).padStart(2, "0")}</span><p>BCU Portfolio</p></div>
                <div className="company-directory-card__logo">
                  <CompanyDirectoryLogo src={company.logo} alt={company.name} />
                </div>
                <div className="company-directory-card__content">
                  <p className="company-directory-card__legal">{company.legalName}</p>
                  <h2>{company.tagline}</h2>
                  <p>{company.description}</p>
                  <div className="company-directory-card__sectors">
                    {(company.sectors.length ? company.sectors : ["BCU Group Company"]).map((sector) => <span key={sector}>{sector}</span>)}
                  </div>
                  <div className="company-directory-card__footer">
                    <div><strong>{company.projectCount}</strong><span>Projects and business units</span></div>
                    {company.slug === "rfc" ? (
                      <a href="https://rfc-web-zeta.vercel.app/">Explore Company<span aria-hidden="true">↗</span></a>
                    ) : company.slug === "smartcycle" ? (
                      <a href="https://smartcycle360.com">Explore Company<span aria-hidden="true">↗</span></a>
                    ) : (
                      <Link href={`/companies/${company.slug}`}>Explore Company<span aria-hidden="true">↗</span></Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {!companies.length && <div className="news-empty-state"><span>No companies</span><h2>Company profiles will appear here when activated.</h2></div>}
        </div>
      </section>

      <section className="companies-model section">
        <div className="section-container companies-model__grid">
          <div className="section-heading"><p className="section-kicker">How We Operate</p><h2>A coordinated portfolio.<br /><span>Distinct operations.</span></h2></div>
          <div className="companies-model__list">
            <article><span>01</span><div><h3>Strategic Direction</h3><p>BCU provides direction for initiatives that it undertakes or coordinates, within its constitutional objects.</p></div></article>
            <article><span>02</span><div><h3>Independent Operations</h3><p>Each separately operated venture develops its own products, teams, customers and operating model.</p></div></article>
            <article><span>03</span><div><h3>Shared Capabilities</h3><p>Where appropriate and properly documented, participating ventures may collaborate through shared capabilities and partnerships.</p></div></article>
            <article><span>04</span><div><h3>Scalable Growth</h3><p>BCU may develop additional programmes, projects and ventures consistent with its objects and applicable law.</p></div></article>
          </div>
        </div>
      </section>

      <section className="companies-expansion section">
        <div className="companies-expansion__glow" />
        <div className="section-container companies-expansion__content">
          <p className="section-kicker">Future Growth</p>
          <h2>Designed to expand<span>beyond two companies.</span></h2>
          <p>BCU’s Memorandum sets out a broad range of objects. Future activities will be undertaken directly, through projects or through separately established entities, subject to the applicable legal and regulatory requirements.</p>
          <Link href="/contact" className="button button--gold">Partner With BCU<span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
