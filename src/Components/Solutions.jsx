import {
  FaUniversity,
  FaShoppingCart,
  FaHospital,
  FaGraduationCap,
  FaIndustry,
  FaHotel,
  FaTruck,
  FaBuilding,
} from "react-icons/fa";

const solutions = [
  {
    icon: <FaUniversity />,
    title: "Banking",
    description: "Secure digital banking, customer onboarding, payments and analytics.",
    details: "We help financial teams modernize onboarding, transaction workflows, and customer engagement with secure digital experiences.",
  },
  {
    icon: <FaShoppingCart />,
    title: "Retail",
    description: "Inventory, billing, CRM and customer engagement for retailers.",
    details: "Retail brands rely on us to connect sales, inventory, and customer intelligence into one streamlined platform.",
  },
  {
    icon: <FaHospital />,
    title: "Healthcare",
    description: "Hospital management, appointments and patient records.",
    details: "We support healthcare providers with secure, organized systems for operations, patients, and scheduling.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Education",
    description: "Student portals, attendance, online learning and examinations.",
    details: "Educational institutions use our solutions to simplify administration and enrich the student experience.",
  },
  {
    icon: <FaIndustry />,
    title: "Manufacturing",
    description: "Production planning, inventory and supply chain management.",
    details: "Manufacturing teams benefit from connected planning, inventory visibility, and smarter operational insights.",
  },
  {
    icon: <FaHotel />,
    title: "Hospitality",
    description: "Hotel reservations, billing and customer relationship management.",
    details: "We help hotels improve guest experience, reservations, and service quality with connected business tools.",
  },
  {
    icon: <FaTruck />,
    title: "Logistics",
    description: "Fleet management, shipment tracking and warehouse operations.",
    details: "Logistics companies use our platform to track shipments, optimize fleet movement, and monitor operations in real time.",
  },
  {
    icon: <FaBuilding />,
    title: "Enterprise",
    description: "Complete ERP solutions for large organizations.",
    details: "Enterprise teams use our ecosystem to unify departments and simplify complex operational processes at scale.",
  },
];

function Solutions({ onOpenDetails }) {
  return (
    <section className="solutions" id="solutions">

      <div className="section-title">
        <h2>Solutions for Every Industry</h2>
        <p>
          We build scalable digital solutions that help businesses
          automate operations and improve productivity.
        </p>
      </div>

      <div className="solution-grid">
        {solutions.map((item, index) => (
          <div className="solution-card" key={index}>

            <div className="solution-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <button type="button" onClick={() => onOpenDetails({ title: item.title, summary: item.description, body: item.details, actionLabel: `Explore ${item.title}` })}>Discover</button>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Solutions;