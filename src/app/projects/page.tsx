export const metadata = {
  title: "Our Companies Projects | BCU Group",
  description: "Explore technology projects from SmartCycle360 and food innovation projects from Ready Food Company.",
};

const companyProjects = [
  {
    name: "SmartCycle360 Projects",
    eyebrow: "Technology & Innovation",
    description: "Explore digital products, intelligent platforms and technology solutions developed by SmartCycle360.",
    href: "https://www.smartcycle360.com/products",
    className: "company-projects-card--smartcycle",
    action: "Explore SmartCycle360 Products",
  },
  {
    name: "RFC Projects",
    eyebrow: "Food Systems & Services",
    description: "Discover Ready Food Company products, ready-to-eat meals and food solutions.",
    href: "https://rfc-web-zeta.vercel.app/products",
    className: "company-projects-card--rfc",
    action: "Explore RFC Products",
  },
];

export default function ProjectsPage() {
  return (
    <main className="company-projects-page">
      <div className="section-container">
        <header className="company-projects-heading">
          <p className="section-kicker">BCU Group Portfolio</p>
          <h1>Our Companies <span>Projects</span></h1>
          <p>Explore products, services and innovations from the companies within BCU Group.</p>
        </header>

        <section className="company-projects-grid" aria-label="Company projects">
          {companyProjects.map((company) => (
            <a
              className={`company-projects-card ${company.className}`}
              href={company.href}
              key={company.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <span className="company-projects-card__eyebrow">{company.eyebrow}</span>
                <h2>{company.name}</h2>
                <p>{company.description}</p>
              </div>
              <div className="company-projects-card__link">
                {company.action}
                <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}
