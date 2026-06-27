import {
  FaCode,
  FaMobileAlt,
  FaCloud,
  FaRobot,
  FaShieldAlt,
  FaDatabase,
  FaChartLine,
  FaPaintBrush,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Web Development",
    desc: "Responsive and scalable web applications using modern technologies.",
    details: "We design fast, secure, and scalable websites and web apps tailored to your audience, workflow, and growth goals.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile Apps",
    desc: "Android and iOS applications with beautiful user experiences.",
    details: "Our mobile teams build intuitive apps with smooth performance, modern UI, and reliable integrations for real business use.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Solutions",
    desc: "Secure cloud deployment, hosting and infrastructure management.",
    details: "From cloud migration to hosting optimization, we help businesses stay resilient, efficient, and ready to scale.",
  },
  {
    icon: <FaRobot />,
    title: "Artificial Intelligence",
    desc: "AI-powered business automation and predictive analytics.",
    details: "We implement automation, forecasting, and smart workflows that reduce manual effort while improving decision-making.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Cyber Security",
    desc: "Protect your business with advanced security solutions.",
    details: "Our security services include risk assessment, access control, monitoring, and protection against modern digital threats.",
  },
  {
    icon: <FaDatabase />,
    title: "Database Management",
    desc: "Reliable database design, migration and optimization.",
    details: "We structure, secure, and optimize data systems so your operations stay reliable, searchable, and future-ready.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Analytics",
    desc: "Interactive dashboards and real-time business insights.",
    details: "Turn raw data into clear reports and live dashboards that reveal trends, opportunities, and performance gaps instantly.",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    desc: "Modern interfaces designed for excellent user experience.",
    details: "We craft polished, accessible, and conversion-focused interfaces that feel effortless across every device.",
  },
];

function Services({ onOpenDetails }) {
  return (
    <section className="services" id="services">
      <div className="section-title">
        <h2>Our Services</h2>
        <p>
          We deliver innovative software solutions for startups, enterprises,
          and growing businesses.
        </p>
      </div>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <button
              type="button"
              className="card-link"
              onClick={() => onOpenDetails({ title: service.title, summary: service.desc, body: service.details, actionLabel: `Discuss ${service.title}` })}
            >
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;