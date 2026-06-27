const customers = [
  {
    company: "TechNova",
    location: "India",
    text: "Improved productivity by 60% using our business solutions.",
  },
  {
    company: "CloudX",
    location: "USA",
    text: "Successfully migrated to cloud infrastructure with zero downtime.",
  },
  {
    company: "RetailHub",
    location: "Singapore",
    text: "Automated inventory and sales operations across multiple branches.",
  },
  {
    company: "HealthCare Plus",
    location: "UK",
    text: "Digitized patient records and appointment management.",
  },
  {
    company: "EduWorld",
    location: "Australia",
    text: "Enhanced online learning experience for over 50,000 students.",
  },
  {
    company: "Global Manufacturing",
    location: "Germany",
    text: "Reduced operational costs through ERP automation.",
  },
];

function Customers() {
  return (
    <section className="customers" id="customers">

      <div className="section-title">
        <h2>Trusted by Businesses Worldwide</h2>

        <p>
          Thousands of organizations trust our software
          to run their business every day.
        </p>
      </div>

      <div className="customer-grid">
        {customers.map((customer, index) => (
          <div className="customer-card" key={index}>

            <div className="company-logo">
              {customer.company.charAt(0)}
            </div>

            <h3>{customer.company}</h3>

            <span>{customer.location}</span>

            <p>{customer.text}</p>

          </div>
        ))}
      </div>

      <div className="trusted-section">

        <h3>Trusted By</h3>

        <div className="brand-list">

          <span>Microsoft</span>
          <span>Google</span>
          <span>Amazon</span>
          <span>Oracle</span>
          <span>IBM</span>
          <span>Infosys</span>
          <span>TCS</span>
          <span>Wipro</span>

        </div>

      </div>

    </section>
  );
}

export default Customers;
