import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "John Anderson",
    company: "TechNova",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Their business software streamlined our operations and improved productivity significantly.",
  },
  {
    name: "Sophia Williams",
    company: "CloudX",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Outstanding support team and excellent cloud solutions for our organization.",
  },
  {
    name: "David Miller",
    company: "RetailHub",
    image:
      "https://randomuser.me/api/portraits/men/75.jpg",
    review:
      "Our sales increased after implementing their CRM and analytics platform.",
  },
  {
    name: "Emily Johnson",
    company: "HealthCare Plus",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Highly professional team with secure and scalable healthcare solutions.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="section-title">
        <h2>What Our Clients Say</h2>

        <p>
          Hear from organizations that trust our software every day.
        </p>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <h4>{item.company}</h4>

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p>"{item.review}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;