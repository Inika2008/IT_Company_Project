const products = [
  {
    name: "CRM",
    description: "Manage leads, sales, and customer relationships efficiently.",
    details: "A unified CRM experience that helps teams track opportunities, automate follow-ups, and improve every customer conversation.",
  },
  {
    name: "HRMS",
    description: "Employee management, payroll, attendance, and recruitment.",
    details: "Simplify workforce operations with attendance, payroll, hiring, and employee lifecycle tools in one place.",
  },
  {
    name: "Projects",
    description: "Plan, track, and collaborate on projects with your team.",
    details: "Coordinate work, timelines, and progress with a clear system that keeps priorities visible and delivery on track.",
  },
  {
    name: "Accounting",
    description: "Create invoices, manage expenses, and financial reports.",
    details: "Stay on top of finance with automated invoicing, budget visibility, and accurate reporting in real time.",
  },
  {
    name: "Inventory",
    description: "Track stock levels, warehouses, and product movement.",
    details: "Gain better control of stock movements, warehouse operations, and replenishment with live inventory visibility.",
  },
  {
    name: "Help Desk",
    description: "Deliver excellent customer support through ticket management.",
    details: "Resolve customer issues faster with structured workflows, shared visibility, and a clear support process.",
  },
  {
    name: "Analytics",
    description: "Visualize business performance with powerful dashboards.",
    details: "Bring data together into actionable dashboards that help leadership track growth, efficiency, and key metrics.",
  },
  {
    name: "Mail Suite",
    description: "Professional business email with calendars and collaboration.",
    details: "Create a polished communication hub with business email, calendar sharing, and team collaboration tools.",
  },
];

function Products({ onOpenDetails }) {
  return (
    <section className="products" id="products">
      <div className="section-title">
        <h2>Our Products</h2>
        <p>
          Powerful cloud-based software designed to simplify business operations.
        </p>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <button
              type="button"
              className="card-link dark"
              onClick={() => onOpenDetails({ title: product.name, summary: product.description, body: product.details, actionLabel: `Explore ${product.name}` })}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;