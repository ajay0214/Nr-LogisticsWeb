
// Careers.js

import React, { useState } from "react";
import styled from "styled-components";
import {
  FiBriefcase,
  FiUsers,
  FiTrendingUp,
  FiAward,
  FiSend,
} from "react-icons/fi";

const Careers = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    location: "",
    position: "",
    experience: "",
    currentCompany: "",
    currentSalary: "",
    expectedSalary: "",
    noticePeriod: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*NEW CAREER APPLICATION*

*Full Name:* ${formData.fullName}
*Mobile:* ${formData.mobile}
*Email:* ${formData.email}
*Location:* ${formData.location}

*Position Applied:* ${formData.position}
*Experience:* ${formData.experience}

*Current Company:* ${formData.currentCompany}
*Current Salary:* ${formData.currentSalary}
*Expected Salary:* ${formData.expectedSalary}
*Notice Period:* ${formData.noticePeriod}

*Message:*
${formData.message}
`;

    const whatsappUrl =
      `https://wa.me/918822811492?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <Section>
      <Container>

        <Hero>
          <Tag>CAREERS</Tag>

          <Title>
            Build Your Career With
            <br />
            NR LOGISTICS
          </Title>

          <Subtitle>
            Join a growing logistics organization where
            innovation, reliability, and professional growth
            drive success.
          </Subtitle>
        </Hero>

        <BenefitsGrid>
          <BenefitCard>
            <FiBriefcase />
            <h3>Career Growth</h3>
            <p>
              Opportunities to learn, grow, and advance
              professionally.
            </p>
          </BenefitCard>

          <BenefitCard>
            <FiUsers />
            <h3>Great Team</h3>
            <p>
              Work alongside talented professionals in
              a collaborative environment.
            </p>
          </BenefitCard>

          <BenefitCard>
            <FiTrendingUp />
            <h3>Fast Growing Company</h3>
            <p>
              Be part of a company expanding across
              domestic and international markets.
            </p>
          </BenefitCard>

          <BenefitCard>
            <FiAward />
            <h3>Professional Excellence</h3>
            <p>
              Develop your skills through real-world
              logistics and supply chain challenges.
            </p>
          </BenefitCard>
        </BenefitsGrid>

        <FormWrapper>
          <FormTitle>
            Apply For A Position
          </FormTitle>

          <Form onSubmit={handleSubmit}>

            <Input
              type="text"
              name="fullName"
              placeholder="Full Name *"
              required
              onChange={handleChange}
            />

            <Input
              type="tel"
              name="mobile"
              placeholder="Mobile Number *"
              required
              onChange={handleChange}
            />

            <Input
              type="email"
              name="email"
              placeholder="Email Address *"
              required
              onChange={handleChange}
            />

            <Input
              type="text"
              name="location"
              placeholder="Current Location *"
              required
              onChange={handleChange}
            />

            <Input
              type="text"
              name="position"
              placeholder="Position Applying For *"
              required
              onChange={handleChange}
            />

            <Input
              type="text"
              name="experience"
              placeholder="Years of Experience *"
              required
              onChange={handleChange}
            />

            <Input
              type="text"
              name="currentCompany"
              placeholder="Current Company"
              onChange={handleChange}
            />

            <Input
              type="text"
              name="currentSalary"
              placeholder="Current Salary"
              onChange={handleChange}
            />

            <Input
              type="text"
              name="expectedSalary"
              placeholder="Expected Salary"
              onChange={handleChange}
            />

            <Input
              type="text"
              name="noticePeriod"
              placeholder="Notice Period"
              onChange={handleChange}
            />

            <TextArea
              rows="5"
              name="message"
              placeholder="Additional Message"
              onChange={handleChange}
            />

            <SubmitButton type="submit">
              <FiSend />
              Submit Application
            </SubmitButton>

          </Form>
        </FormWrapper>

      </Container>
    </Section>
  );
};

export default Careers;

/* ========================= */
/* STYLES */
/* ========================= */

const Section = styled.section`
  padding: 100px 0;
  background: #f8fafc;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: auto;
`;

const Hero = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const Tag = styled.div`
text-align: center;
  font-size: 25px;

  letter-spacing: 3px;

  text-transform: uppercase;

  color: ${({ theme }) =>
    theme.colors.secondary};

  margin-bottom: 14px;

  font-weight: 700;
`;

const Title = styled.h1`
  font-size: 48px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 34px;
  }
`;

const Subtitle = styled.p`
  max-width: 700px;
  margin: auto;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.medium};
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 20px;
  margin-bottom: 60px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2,1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const BenefitCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 20px;
  text-align: center;

  svg {
    font-size: 35px;
    margin-bottom: 15px;
    color: ${({ theme }) => theme.colors.primary};
  }

  p {
    color: ${({ theme }) => theme.colors.medium};
    line-height: 1.7;
  }
`;

const FormWrapper = styled.div`
  background: white;
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.08);
`;

const FormTitle = styled.h2`
  text-align: center;
  margin-bottom: 30px;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input`
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 12px;
`;

const TextArea = styled.textarea`
  grid-column: 1/-1;
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 12px;
`;

const SubmitButton = styled.button`
  grid-column: 1/-1;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  color: white;
  border: none;
  padding: 16px;
  border-radius: 14px;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  font-size: 16px;
  font-weight: 600;
`;

