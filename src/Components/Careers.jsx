import {
  FaLaptopCode,
  FaPalette,
  FaChartLine,
  FaCloud,
} from "react-icons/fa";

const jobs = [
  {
    icon: <FaLaptopCode />,
    title: "React Developer",
    location: "Chennai",
    type: "Full Time",
    details: "Build modern web experiences with React, component architecture, and high-performance front-end practices.",
  },
  {
    icon: <FaPalette />,
    title: "UI/UX Designer",
    location: "Bangalore",
    type: "Full Time",
    details: "Shape thoughtful interfaces, design systems, and product experiences with a strong user-first approach.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Analyst",
    location: "Coimbatore",
    type: "Hybrid",
    details: "Translate business goals into clear processes, requirements, and digital solutions that create measurable value.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Engineer",
    location: "Remote",
    type: "Remote",
    details: "Design secure cloud infrastructure, automation, and scalable deployment workflows for modern products.",
  },
];

function Careers({ onOpenDetails }) {
  return (
    <section className="careers" id="careers">

      <div className="section-title">
        <h2>Join Our Team</h2>

        <p>
          Work with talented people and build software
          that impacts millions of users worldwide.
        </p>
      </div>

      <div className="career-grid">

        {jobs.map((job, index) => (
          <div className="career-card" key={index}>

            <div className="career-icon">
              {job.icon}
            </div>

            <h3>{job.title}</h3>

            <p>
              📍 {job.location}
            </p>

            <span>{job.type}</span>

            <button type="button" onClick={() => onOpenDetails({ title: job.title, summary: `${job.type} • ${job.location}`, body: job.details, actionLabel: `Apply for ${job.title}` })}>Apply Now</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Careers;