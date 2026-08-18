import React, { useState } from "react";
import styled from "styled-components";
import {
  FaHandshake,
  FaGlobe,
  FaChartLine,
  FaHeadset,
} from "react-icons/fa";

/* ================= PAGE ================= */

const FranchiseEnquiry = () => {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    experience: "",
    investment: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*FRANCHISE ENQUIRY - NR LOGISTICS*

Name: ${form.name}
Mobile: ${form.mobile}
Email: ${form.email}
City: ${form.city}

Experience: ${form.experience}
Investment Capacity: ${form.investment}

Message:
${form.message}
`;

    const whatsappUrl = `https://wa.me/918822811492?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <Page>

      {/* HERO */}
      <Hero>
        <h1>Franchise Opportunity</h1>
        <p>
          Partner with NR Logistics and build a profitable business in the
          fast-growing logistics industry with full operational support,
          branding, and training.
        </p>
      </Hero>

      {/* BENEFITS */}
      <Section>
        <Title>Why Partner With Us</Title>

        <Grid>
          <Card>
            <FaHandshake />
            <h3>Trusted Brand</h3>
            <p>Join a reliable logistics network with strong market presence.</p>
          </Card>

          <Card>
            <FaChartLine />
            <h3>High Growth</h3>
            <p>Expand your business with increasing logistics demand.</p>
          </Card>

          <Card>
            <FaGlobe />
            <h3>Wide Network</h3>
            <p>Operate across India & UAE logistics corridors.</p>
          </Card>

          <Card>
            <FaHeadset />
            <h3>Full Support</h3>
            <p>End-to-end operational, technical, and marketing support.</p>
          </Card>
        </Grid>
      </Section>

      {/* INFO */}
      <Section>
        <InfoBox>
          <h2>Investment & Business Model</h2>
          <p>
            NR Logistics franchise model is designed for entrepreneurs who want
            to enter the logistics industry with a proven system. We provide
            training, branding, operational guidance, and customer acquisition
            support.
          </p>
        </InfoBox>
      </Section>

      {/* FORM */}
      <Section>
        <Title>Franchise Enquiry Form</Title>

        <Form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
            required
          />

          <input
            name="experience"
            placeholder="Business Experience"
            onChange={handleChange}
          />

          <select name="investment" onChange={handleChange} required>
            <option value="">Investment Capacity</option>
            <option>Below 5 Lakhs</option>
            <option>5 - 10 Lakhs</option>
            <option>10 - 25 Lakhs</option>
            <option>Above 25 Lakhs</option>
          </select>

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            onChange={handleChange}
          />

          <button type="submit">Submit Enquiry</button>
        </Form>
      </Section>

    </Page>
  );
};

export default FranchiseEnquiry;

/* ================= STYLES (THEME BASED) ================= */

const Page = styled.div`
  background: ${({ theme }) => theme.colors.lightBg};
`;

/* HERO */
const Hero = styled.div`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );
  color: ${({ theme }) => theme.colors.lightText};
  text-align: center;
  padding: 100px 20px;

  h1 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 42px;
    margin-bottom: 15px;
  }

  p {
    max-width: 800px;
    margin: auto;
    font-family: ${({ theme }) => theme.fonts.body};
    line-height: 1.8;
    opacity: 0.9;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    h1 {
      font-size: 28px;
    }
  }
`;

/* SECTION */
const Section = styled.div`
  max-width: 1200px;
  margin: auto;
  padding: 80px 20px;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 40px;
  color: ${({ theme }) => theme.colors.darkText};
  font-family: ${({ theme }) => theme.fonts.heading};
`;

/* GRID */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

/* CARD */
const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};
  padding: 30px;
  border-radius: 16px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadows.light};
  transition: ${({ theme }) => theme.transition};

  &:hover {
    transform: translateY(-6px);
  }

  svg {
    font-size: 40px;
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: 12px;
  }

  h3 {
    font-family: ${({ theme }) => theme.fonts.heading};
    margin-bottom: 10px;
  }

  p {
    color: ${({ theme }) => theme.colors.grayText};
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 14px;
    line-height: 1.6;
  }
`;

/* INFO */
const InfoBox = styled.div`
  background: ${({ theme }) => theme.colors.white};
  padding: 40px;
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.shadows.light};

  h2 {
    margin-bottom: 15px;
    font-family: ${({ theme }) => theme.fonts.heading};
  }

  p {
    color: ${({ theme }) => theme.colors.grayText};
    line-height: 1.8;
  }
`;

/* FORM */
const Form = styled.form`
  display: grid;
  gap: 15px;
  max-width: 700px;
  margin: auto;

  input,
  select,
  textarea {
    padding: 14px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 10px;
    font-family: ${({ theme }) => theme.fonts.body};
    outline: none;
  }

  button {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.lightText};
    padding: 14px;
    border: none;
    border-radius: 10px;
    font-weight: bold;
    cursor: pointer;
    transition: ${({ theme }) => theme.transition};

    &:hover {
      background: ${({ theme }) => theme.colors.secondary};
    }
  }
`;