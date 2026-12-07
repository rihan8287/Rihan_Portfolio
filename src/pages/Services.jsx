
const services = [
  {
    number: "01",
    symbol: "◈",
    title: "Meta Ads",
    description:
      "Facebook and Instagram advertising campaigns focused on lead generation and business growth."
  },
  {
    number: "02",
    symbol: "◎",
    title: "Google Ads",
    description:
      "Search advertising campaigns to reach potential customers who are actively looking for your services."
  },
  {
    number: "03",
    symbol: "⌕",
    title: "SEO",
    description:
      "Website optimization, keyword research and on-page SEO to improve organic search visibility."
  },
  {
    number: "04",
    symbol: "▣",
    title: "Social Media Marketing",
    description:
      "Social media management, content planning and engaging creative posts for brands."
  },
  {
    number: "05",
    symbol: "✦",
    title: "AI Video Creation",
    description:
      "AI model videos and promotional advertisements for products, services and businesses."
  },
  {
    number: "06",
    symbol: "◇",
    title: "Website Development",
    description:
      "Professional WordPress websites and landing pages for business promotion."
  }
];

export default function Services() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">WHAT I DO</p>
        <h1>My <span>Services.</span></h1>
        <p>Creative digital solutions for modern businesses.</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>
            <div className="service-top">
              <span className="service-symbol">
                {service.symbol}
              </span>
              <span>{service.number}</span>
            </div>

            <h2>{service.title}</h2>
            <p>{service.description}</p>

            <span className="service-arrow">↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}
