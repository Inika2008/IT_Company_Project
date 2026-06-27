import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill all required fields.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("✅ Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          message: "",
        });
      } else {
        setStatus(data.message);
      }
    } catch (error) {
      console.log(error);

      setStatus("❌ Unable to connect to server.");
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="section-title">
        <h2>Contact Us</h2>
        <p>
          We would love to hear from you. Share your goals and we will shape a
          solution around them.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Send Message</button>

        {status && (
          <p
            style={{
              marginTop: "15px",
              color: "#0066ff",
              fontWeight: "600",
            }}
          >
            {status}
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;