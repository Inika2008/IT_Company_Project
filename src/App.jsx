import { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import Products from "./Components/Products";
import Solutions from "./Components/Solutions";
import Customers from "./Components/Customers";
import Statistics from "./Components/Statistics";
import Testimonials from "./Components/Testimonials";
import Careers from "./Components/Careers";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {
  const [modalContent, setModalContent] = useState(null);

  useEffect(() => {
    const handleClick = (event) => {
      const trigger = event.target.closest(
        "button, a, input, textarea, .service-card, .product-card, .solution-card, .customer-card, .stat-card, .testimonial-card, .career-card"
      );

      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      trigger.appendChild(ripple);

      ripple.addEventListener("animationend", () => ripple.remove());
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  const openModal = (content) => setModalContent(content);
  const closeModal = () => setModalContent(null);

  return (
    <>
      <Navbar />
      <Hero />
      <Services onOpenDetails={openModal} />
      <Products onOpenDetails={openModal} />
      <Solutions onOpenDetails={openModal} />
      <Customers />
      <Statistics />
      <Testimonials />
      <Careers onOpenDetails={openModal} />
      <Contact />
      <Footer />

      {modalContent ? (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={closeModal} aria-label="Close details">
              ×
            </button>
            <h3>{modalContent.title}</h3>
            <p className="modal-summary">{modalContent.summary}</p>
            <div className="modal-body">{modalContent.body}</div>
            <button
              type="button"
              className="modal-action"
              onClick={() => {
                closeModal();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {modalContent.actionLabel || "Get Started"}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default App;