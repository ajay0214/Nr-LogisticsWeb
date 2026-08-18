import React from "react";
import styled from "styled-components";
import {
  FiTruck,
  FiMapPin,
  FiUsers,
  FiClock,
} from "react-icons/fi";

const stats = [
  {
    icon: <FiTruck />,
    number: "500+",
    label: "Shipments Delivered",
  },
  {
    icon: <FiMapPin />,
    number: "50+",
    label: "Cities Covered",
  },
  {
    icon: <FiUsers />,
    number: "100+",
    label: "Trusted Clients",
  },
  {
    icon: <FiClock />,
    number: "24/7",
    label: "Customer Support",
  },
];

const StatsSection = () => {
  return (
    <Section>
      <Container>
        <Title>Our Performance in Numbers</Title>

        <SubTitle>
          Delivering trust, speed, and reliability across every shipment
        </SubTitle>

        <Grid>
          {stats.map((item, index) => (
            <Card key={index}>
              <Glow />

              <IconBox>{item.icon}</IconBox>

              <Number>{item.number}</Number>

              <Label>{item.label}</Label>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};

export default StatsSection;

/* SECTION */
const Section = styled.section`
  padding: 110px 0;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.darkBg},
    #0b1220
  );

  color: ${({ theme }) => theme.colors.white};

  position: relative;

  overflow: hidden;

  @media (max-width: 768px) {
    padding: 80px 0;
  }
`;

/* CONTAINER */
const Container = styled.div`
  width: 90%;
  max-width: 1220px;

  margin: 0 auto;

  text-align: center;
`;

/* TITLE */
const Title = styled.h2`
  font-size: 42px;

  font-weight: 700;

  margin-bottom: 12px;

  font-family: ${({ theme }) =>
    theme.fonts.heading};

  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 30px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

/* SUBTITLE */
const SubTitle = styled.p`
  font-size: 16px;

  color: rgba(255, 255, 255, 0.7);

  margin-bottom: 60px;

  line-height: 1.8;

  max-width: 700px;

  margin-left: auto;

  margin-right: auto;

  @media (max-width: 768px) {
    font-size: 15px;

    margin-bottom: 40px;
  }
`;

/* GRID */
const Grid = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 26px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;

    gap: 20px;
  }
`;

/* CARD */
const Card = styled.div`
  position: relative;

  padding: 38px 26px;

  border-radius: 18px;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid rgba(255, 255, 255, 0.1);

  backdrop-filter: blur(10px);

  transition: all 0.35s ease;

  overflow: hidden;

  &:hover {
    transform: translateY(-10px);

    background: rgba(255, 255, 255, 0.08);

    box-shadow: 0 20px 50px
      rgba(0, 0, 0, 0.25);
  }
`;

/* GLOW EFFECT */
const Glow = styled.div`
  position: absolute;

  top: -40px;
  right: -40px;

  width: 120px;
  height: 120px;

  background: radial-gradient(
    circle,
    ${({ theme }) => theme.colors.secondary}40,
    transparent 70%
  );

  filter: blur(20px);

  opacity: 0.6;
`;

/* ICON */
const IconBox = styled.div`
  font-size: 30px;

  color: ${({ theme }) =>
    theme.colors.secondary};

  margin-bottom: 18px;

  display: flex;

  justify-content: center;
`;

/* NUMBER (GRADIENT) */
const Number = styled.h3`
  font-size: 38px;

  font-weight: 800;

  margin-bottom: 8px;

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  background-clip: text;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

/* LABEL */
const Label = styled.p`
  font-size: 14px;

  color: rgba(255, 255, 255, 0.7);

  line-height: 1.6;
`;