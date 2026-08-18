import React from "react";
import styled from "styled-components";
import {
  FiPhoneCall,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";

const CTASection = () => {
  return (
    <Section id="contact">
      <Overlay />

      <Container>
        <Content>
          <Title>
            Need Logistics Support?
          </Title>

          <SubTitle>
            Let’s Move Your Business Faster & Smarter
          </SubTitle>

          <Description>
            Get reliable logistics solutions with transparent pricing, fast delivery,
            and real-time tracking support.
          </Description>

          <ButtonGroup>
            <PrimaryButton href="tel:8822811492">
              <FiPhoneCall />
              Call Now
            </PrimaryButton>

            <SecondaryButton href="mailto:nrlogistics2026@gmail.com">
              <FiMail />
              Email Us
            </SecondaryButton>

            <OutlineButton>
              Get Quote <FiArrowRight />
            </OutlineButton>
          </ButtonGroup>
        </Content>
      </Container>
    </Section>
  );
};

export default CTASection;

/* SECTION */
const Section = styled.section`
  position: relative;

  padding: 130px 0;

  background: url("https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=1600&auto=format&fit=crop")
    center/cover no-repeat;

  color: white;

  overflow: hidden;

  @media (max-width: 768px) {
    padding: 90px 0;
  }
`;

/* OVERLAY */
const Overlay = styled.div`
  position: absolute;

  inset: 0;

  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.78),
    rgba(0, 0, 0, 0.6)
  );

  backdrop-filter: blur(2px);
`;

/* CONTAINER */
const Container = styled.div`
  position: relative;

  width: 90%;

  max-width: 1200px;

  margin: 0 auto;

  text-align: center;
`;

/* CONTENT */
const Content = styled.div`
  max-width: 820px;

  margin: 0 auto;
`;

/* SUBTITLE */
const SubTitle = styled.p`
  font-size: 25px;

  letter-spacing: 3px;

  text-transform: uppercase;

 background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  -webkit-background-clip: text;

  -webkit-text-fill-color: transparent;

  background-clip: text;


  margin-bottom: 14px;

  font-weight: 700;
`;

/* TITLE */
const Title = styled.h2`
  font-size: 44px;

  font-weight: 800;

  margin-bottom: 20px;

  line-height: 1.2;

  background: linear-gradient(
    90deg,
    #ffffff,
    #cbd5e1
  );

  -webkit-background-clip: text;

  -webkit-text-fill-color: transparent;

  background-clip: text;

  @media (max-width: 992px) {
    font-size: 38px;
  }

  @media (max-width: 768px) {
    font-size: 30px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

/* DESCRIPTION */
const Description = styled.p`
  font-size: 16px;

  color: rgba(255, 255, 255, 0.8);

  line-height: 1.8;

  margin-bottom: 45px;

  @media (max-width: 768px) {
    font-size: 15px;

    margin-bottom: 35px;
  }
`;

/* BUTTON GROUP */
const ButtonGroup = styled.div`
  display: flex;

  justify-content: center;

  gap: 14px;

  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;

    align-items: center;
  }
`;

/* PRIMARY BUTTON */
const PrimaryButton = styled.a`
  display: flex;

  align-items: center;

  gap: 10px;

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.secondary}
  );

  color: white;

  padding: 14px 26px;

  border-radius: 12px;

  font-weight: 600;

  text-decoration: none;

  transition: all 0.3s ease;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-3px);

    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.3);
  }

  @media (max-width: 768px) {
    width: 100%;

    justify-content: center;
  }
`;

/* SECONDARY BUTTON */
const SecondaryButton = styled.a`
  display: flex;

  align-items: center;

  gap: 10px;

  background: rgba(255, 255, 255, 0.08);

  color: white;

  border: 1px solid rgba(255, 255, 255, 0.25);

  padding: 14px 26px;

  border-radius: 12px;

  font-weight: 600;

  text-decoration: none;

  transition: all 0.3s ease;

  backdrop-filter: blur(8px);

  &:hover {
    background: rgba(255, 255, 255, 0.15);

    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    width: 100%;

    justify-content: center;
  }
`;

/* OUTLINE BUTTON */
const OutlineButton = styled.button`
  display: flex;

  align-items: center;

  gap: 10px;

  background: rgba(255, 255, 255, 0.12);

  color: white;

  border: none;

  padding: 14px 26px;

  border-radius: 12px;

  font-weight: 600;

  cursor: pointer;

  transition: all 0.3s ease;

  backdrop-filter: blur(8px);

  &:hover {
    background: rgba(255, 255, 255, 0.2);

    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    width: 100%;

    justify-content: center;
  }
`;