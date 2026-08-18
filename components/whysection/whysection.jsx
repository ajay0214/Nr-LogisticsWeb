"use client";

import React from "react";
import styled from "styled-components";
import { FaCalculator } from "react-icons/fa6";
import { FiShield, FiTruck, FiTrendingUp, FiUsers } from "react-icons/fi";

const features = [
  {
    icon: <FiShield />,
    title: "Reliability First",
    desc: "We ensure safe, secure and on-time delivery for every shipment with strict operational control.",
  },
  {
    icon: <FiTruck />,
    title: "Modern Logistics Network",
    desc: "Smart routing, optimized transport systems and efficient cargo handling across regions.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Innovation Driven",
    desc: "We use modern logistics practices to improve speed, accuracy and transparency.",
  },
  {
    icon: <FiUsers />,
    title: "Customer Centric Approach",
    desc: "Dedicated support and flexible solutions tailored to each business requirement.",
  },
];

const WhySection = () => {
  return (
    <SectionContainer id="whychooseus">
      <ContentWrapper>
        <Title>Why NR Logistics?</Title>

        <SubTitle>Built on Trust, Driven by Innovation</SubTitle>

        <Description>
          We are redefining logistics with precision, transparency, and a
          customer-first mindset.
        </Description>

        <RateCalculatorWrapper>
          <CalculatorButton href="/rate-calculator">
            <FaCalculator /> Rate Calculator
          </CalculatorButton>
        </RateCalculatorWrapper>

        <Grid>
          {features.map((item, index) => (
            <Card key={index}>
              <TopBar />

              <IconBox>{item.icon}</IconBox>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>
            </Card>
          ))}
        </Grid>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default WhySection;

const RateCalculatorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 50px;
  position: relative;
`;

const CalculatorButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: linear-gradient(
    135deg,
    #1d4ed8 0%,
    #10b981 100%
  ); /* Image-la irukra maari Blue to Green gradient */
  color: white;
  padding: 16px 36px;
  border-radius: 14px;
  font-size: 20px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(16, 185, 129, 0.2);
  transition: all 0.3s ease;
  border: 4px solid #e2e8f0; /* Image-la irukra outer double border look */

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(16, 185, 129, 0.3);
  }

  svg {
    font-size: 24px;
  }
`;

const PointerText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 12px;
  color: #1d4ed8;
  font-size: 15px;
  font-weight: 600;
  font-style: italic;
  font-family: "Comic Sans MS", cursive, sans-serif;

  &::before {
    content: "↵";
    font-size: 24px;
    transform: rotate(90deg);
    display: inline-block;
    margin-bottom: 2px;
    font-weight: bold;
  }
`;

const SectionContainer = styled.section`
  padding: 110px 0;

  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);

  position: relative;

  overflow: hidden;

  @media (max-width: 768px) {
    padding: 80px 0;
  }
`;

const ContentWrapper = styled.div`
  width: 90%;
  max-width: 1240px;

  margin: 0 auto;

  text-align: center;
`;

const SubTitle = styled.p`
  font-size: 25px;

  letter-spacing: 3px;

  text-transform: uppercase;

  color: ${({ theme }) => theme.colors.secondary};

  margin-bottom: 14px;

  font-weight: 700;
`;

const Title = styled.h2`
  font-size: 44px;

  font-weight: 700;

  color: ${({ theme }) => theme.colors.dark};

  margin-bottom: 18px;

  line-height: 1.2;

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

const Description = styled.p`
  font-size: 16px;

  color: ${({ theme }) => theme.colors.medium};

  max-width: 720px;

  margin: 0 auto 60px;

  line-height: 1.8;

  @media (max-width: 768px) {
    font-size: 15px;

    margin-bottom: 40px;
  }
`;

const Grid = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 28px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;

    gap: 22px;
  }
`;

const Card = styled.div`
  background: white;

  padding: 35px 28px;

  border-radius: 22px;

  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.05);

  transition: all 0.35s ease;

  text-align: left;

  position: relative;

  overflow: hidden;

  border: 1px solid rgba(0, 0, 0, 0.04);

  &:hover {
    transform: translateY(-10px);

    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.09);
  }

  &:hover ${""}div {
    transform: scale(1.08);
  }

  h3 {
    font-size: 20px;

    margin: 22px 0 12px;

    color: ${({ theme }) => theme.colors.dark};

    line-height: 1.4;

    @media (max-width: 768px) {
      font-size: 18px;
    }
  }

  p {
    font-size: 14px;

    color: ${({ theme }) => theme.colors.medium};

    line-height: 1.8;

    @media (max-width: 768px) {
      font-size: 14px;
    }
  }

  @media (max-width: 768px) {
    padding: 30px 24px;
  }
`;

const TopBar = styled.div`
  position: absolute;

  top: 0;
  left: 0;

  width: 100%;
  height: 4px;

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );
`;

const IconBox = styled.div`
  width: 62px;
  height: 62px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  color: white;

  font-size: 26px;

  border-radius: 18px;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

  transition: all 0.35s ease;

  @media (max-width: 768px) {
    width: 58px;
    height: 58px;

    font-size: 24px;
  }
`;
