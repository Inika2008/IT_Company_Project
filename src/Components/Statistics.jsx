import {
  FaUsers,
  FaProjectDiagram,
  FaGlobe,
  FaAward,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaUsers />,
    number: "50,000+",
    title: "Happy Customers",
  },
  {
    icon: <FaProjectDiagram />,
    number: "2,500+",
    title: "Projects Delivered",
  },
  {
    icon: <FaGlobe />,
    number: "70+",
    title: "Countries Served",
  },
  {
    icon: <FaAward />,
    number: "120+",
    title: "Industry Awards",
  },
];

function Statistics() {
  return (
    <section className="statistics" id="statistics">
      <div className="section-title">
        <h2>Our Achievements</h2>
        <p>
          Numbers that reflect our commitment to innovation and customer success.
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon">{item.icon}</div>

            <h1>{item.number}</h1>

            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Statistics;