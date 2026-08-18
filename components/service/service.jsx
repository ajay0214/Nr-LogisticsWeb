"use client";

import React from "react";
import styled from "styled-components";
import {
  FaPlaneDeparture,
  FaGlobeAsia,
  FaTrain,
  FaTruck,
  FaTruckMoving,
  FaBoxes,
  FaCarSide,
  FaMotorcycle,
  FaSnowflake,
  FaLeaf,
} from "react-icons/fa";

const services = [
  {
    title: "Air Cargo",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    description:
      "Our air cargo solutions are designed for speed, security, and efficiency. We ensure seamless transportation of time-sensitive shipments through trusted airline networks, providing reliable delivery schedules and real-time shipment visibility.",
    subServices: [
      {
        icon: <FaPlaneDeparture />,
        title: "Domestic Cargo",
        description:
          "Fast and reliable cargo transportation across major cities and regions within India, ensuring quick transit times and secure handling of shipments.",
      },
      {
        icon: <FaGlobeAsia />,
        title: "International Cargo",
        description:
          "Global air freight services connecting businesses worldwide through efficient customs clearance, international routing, and secure cargo management.",
      },
    ],
  },
  {
    title: "Surface Cargo",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop",
    description:
      "Our surface cargo services offer cost-effective transportation solutions through well-established road and railway networks while maintaining delivery efficiency and cargo safety.",
    subServices: [
      {
        icon: <FaTrain />,
        title: "By Rail",
        description:
          "Economical and dependable bulk cargo transportation through extensive railway networks, ideal for long-distance freight movement.",
      },
      {
        icon: <FaTruck />,
        title: "By Road",
        description:
          "Flexible door-to-door transportation services utilizing modern vehicle fleets for regional and interstate cargo delivery.",
      },
    ],
  },
  {
    title: "Freight Transport",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1200&auto=format&fit=crop",
    description:
      "We provide scalable freight transportation solutions designed to accommodate varying shipment volumes while optimizing operational costs and delivery schedules.",
    subServices: [
      {
        icon: <FaTruckMoving />,
        title: "Full Truck Load",
        description:
          "Dedicated truck transportation for large shipments requiring exclusive vehicle usage, ensuring faster transit and maximum cargo security.",
      },
      {
        icon: <FaBoxes />,
        title: "Half Truck Load",
        description:
          "Cost-efficient freight solutions for medium-sized consignments, allowing businesses to optimize transportation expenses without compromising service quality.",
      },
    ],
  },
  {
    title: "Automobile Transport",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
    description:
      "Specialized vehicle transportation services ensuring safe and damage-free movement of automobiles across cities and states through professionally managed logistics operations.",
    subServices: [
      {
        icon: <FaCarSide />,
        title: "Car Transport",
        description:
          "Secure transportation of personal and commercial vehicles using specialized carriers and professional handling procedures.",
      },
      {
        icon: <FaMotorcycle />,
        title: "Two Wheeler Transport",
        description:
          "Reliable bike and scooter transportation services with proper packaging and safety measures for damage-free delivery.",
      },
    ],
  },
  {
    title: "Express Delivery",
    badge: "Metro Cities Only",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
    description:
      "Our express delivery services are designed for urgent shipments requiring same-day or next-day delivery across major metropolitan locations with enhanced security and handling.",
    subServices: [
      {
        icon: <FaSnowflake />,
        title: "Cold Chain",
        description:
          "Temperature-controlled logistics and transportation for pharmaceuticals, biological products, and temperature-sensitive food items.",
      },
      {
        icon: <FaLeaf />,
        title: "Perishable Goods",
        description:
          "Fast transportation of temperature-sensitive and perishable products ensuring freshness, quality preservation, and timely delivery.",
      },
    ],
  },
];

const ServicesSection = () => {
  return (
    <Section id="services">
      <Container>
        <SectionTag>OUR SERVICES</SectionTag>

        <Title>Connecting Businesses Across The World</Title>

        <Description>
          We provide comprehensive logistics and transportation solutions
          designed to ensure safe, reliable, and timely movement of goods across
          domestic and international markets.
        </Description>

        {services.map((service, index) => (
          <ServiceCard key={index}>
            <ImageWrapper>
              <img src={service.image} alt={service.title} />
            </ImageWrapper>

            <Content>
              <HeadingRow>
                <ServiceTitle>{service.title}</ServiceTitle>

                {service.badge && <Badge>{service.badge}</Badge>}
              </HeadingRow>

              <ServiceDescription>{service.description}</ServiceDescription>

              <SubGrid>
                {service.subServices.map((sub, idx) => (
                  <SubCard key={idx}>
                    <IconBox>{sub.icon}</IconBox>

                    <h4>{sub.title}</h4>

                    <p>{sub.description}</p>
                  </SubCard>
                ))}
              </SubGrid>
            </Content>
          </ServiceCard>
        ))}
      </Container>
    </Section>
  );
};

export default ServicesSection;

/* ========================= */
/* STYLES */
/* ========================= */

const Section = styled.section`
  padding: 110px 0;
  background: #f8fafc;

  @media (max-width: 768px) {
    padding: 80px 0;
  }
`;

const Container = styled.div`
  width: 90%;
  max-width: 1280px;
  margin: auto;
`;

const SectionTag = styled.div`
  text-align: center;
  font-size: 25px;

  letter-spacing: 3px;

  text-transform: uppercase;

  color: ${({ theme }) => theme.colors.secondary};

  margin-bottom: 14px;

  font-weight: 700;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 48px;
  margin-bottom: 20px;
  color: ${({ theme }) => theme.colors.dark};

  @media (max-width: 768px) {
    font-size: 34px;
  }
`;

const Description = styled.p`
  text-align: center;
  max-width: 850px;
  margin: 0 auto 70px;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.medium};
`;

const ServiceCard = styled.div`
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 40px;

  background: white;
  border-radius: 24px;
  overflow: hidden;

  margin-bottom: 40px;

  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const ImageWrapper = styled.div`
  height: 100%;

  img {
    width: 100%;
    height: 100%;
    min-height: 320px;
    object-fit: cover;
    display: block;
  }
`;

const Content = styled.div`
  padding: 40px;
`;

const HeadingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
`;

const ServiceTitle = styled.h3`
  font-size: 32px;
  color: ${({ theme }) => theme.colors.dark};
`;

const Badge = styled.span`
  padding: 8px 14px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 600;

  color: white;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );
`;

const ServiceDescription = styled.p`
  margin: 18px 0 30px;
  line-height: 1.9;
  color: ${({ theme }) => theme.colors.medium};
`;

const SubGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const SubCard = styled.div`
  padding: 24px;
  border-radius: 18px;

  background: #f8fafc;

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  h4 {
    margin: 15px 0 10px;
    font-size: 18px;
    color: ${({ theme }) => theme.colors.dark};
  }

  p {
    line-height: 1.8;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.medium};
  }
`;

const IconBox = styled.div`
  width: 60px;
  height: 60px;

  border-radius: 16px;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 24px;
  color: white;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );
`;
