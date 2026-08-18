"use client";

import React from "react";
import styled from "styled-components";
import {
  FiTarget,
  FiEye,
  FiCheckCircle,
  FiZap,
  FiShield,
} from "react-icons/fi";

const AboutSection = () => {
  return (
    <Section id="about">
      <Container>
        {/* HEADER */}

        <Header>
          <Title>ABOUT NR LOGISTICS</Title>

          <SectionTag>
            Redefining Logistics:
            <br />
            Driven by Reliability,
            <br />
            Led by Innovation.
          </SectionTag>

          <Intro>
            Welcome to NR LOGISTICS, where logistics meets passion, precision,
            and a fresh perspective.
          </Intro>
        </Header>

        {/* STORY */}

        <ContentGrid>
          <ImageWrapper>
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop"
              alt="NR Logistics"
            />
          </ImageWrapper>

          <StoryContent>
            <StoryLabel>Our Story</StoryLabel>

            <StoryText>
              Founded in 2026 by two dynamic women entrepreneurs, our journey
              began with a simple yet powerful vision: to bridge the gaps in the
              traditional supply chain with smarter, more transparent, and
              highly efficient logistics solutions.
            </StoryText>

            <StoryText>
              As a new-generation startup, we don’t just move cargo; we move
              businesses forward.
            </StoryText>

            <StoryText>
              We recognized that the modern market demands more than just
              transportation—it demands a logistics partner that listens,
              adapts, and delivers with absolute integrity.
            </StoryText>

            <StoryText>
              That is why we built NR LOGISTICS from the ground up, combining
              cutting-edge technology with a deeply customer-centric approach.
            </StoryText>
          </StoryContent>
        </ContentGrid>

        {/* WHY DIFFERENT */}

        <SectionHeading>Why We Are Different</SectionHeading>

        <Description>
          Logistics has historically been a male-dominated industry, but we see
          that as our greatest strength. As a women-led enterprise, we bring a
          unique blend of meticulous planning, resilient problem-solving, and
          empathetic collaboration to every project.
        </Description>

        <Description>
          We believe successful logistics relies on strong relationships and
          long-term trust.
        </Description>
        <SectionHeading>Our Core Values</SectionHeading>
        <FeatureGrid>
          <FeatureCard>
            <IconWrap>
              <FiCheckCircle />
            </IconWrap>

            <h3>Precision & Detail</h3>

            <p>
              Every route planned and every shipment tracked with utmost
              accuracy to ensure reliable and efficient delivery.
            </p>
          </FeatureCard>

          <FeatureCard>
            <IconWrap>
              <FiZap />
            </IconWrap>

            <h3>Agility</h3>

            <p>
              Being a lean, modern startup allows us to adapt quickly, customize
              solutions faster, and respond to unique business requirements
              without corporate delays.
            </p>
          </FeatureCard>

          <FeatureCard>
            <IconWrap>
              <FiShield />
            </IconWrap>

            <h3>Unwavering Integrity</h3>

            <p>
              Transparent pricing, honest timelines, and keeping our promises
              form the foundation of every partnership.
            </p>
          </FeatureCard>
        </FeatureGrid>

        {/* MISSION VISION */}

        <MissionVisionGrid>
          <MissionCard>
            <CardIcon>
              <FiTarget />
            </CardIcon>

            <h3>Our Mission</h3>

            <p>
              To provide seamless, secure, and end-to-end logistics solutions
              that empower businesses of all sizes to scale effortlessly.
            </p>
          </MissionCard>

          <VisionCard>
            <CardIcon>
              <FiEye />
            </CardIcon>

            <h3>Our Vision</h3>

            <p>
              To become a trusted, benchmark-setting logistics partner
              recognized for innovation, diversity, and operational excellence.
            </p>
          </VisionCard>
        </MissionVisionGrid>

        {/* STATS */}

        <StatsGrid>
          <StatCard>
            <h2>2026</h2>
            <p>Founded</p>
          </StatCard>

          <StatCard>
            <h2>Global</h2>
            <p>Delivery</p>
          </StatCard>

          <StatCard>
            <h2>100%</h2>
            <p>Transparency</p>
          </StatCard>

          <StatCard>
            <h2>Smart</h2>
            <p>Logistics</p>
          </StatCard>
        </StatsGrid>
      </Container>
    </Section>
  );
};

export default AboutSection;

/* ========================= */
/* STYLES */
/* ========================= */

const Section = styled.section`
  padding: 110px 0;
  background: #fff;

  @media (max-width: 768px) {
    padding: 80px 0;
  }
`;

const Container = styled.div`
  width: 90%;
  max-width: 1250px;
  margin: auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 70px;
`;

const SectionTag = styled.span`
  display: inline-block;

  font-size: 25px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 14px;
  font-weight: 700;
`;

const Title = styled.h2`
  font-size: 52px;

  line-height: 1.15;

  margin-bottom: 20px;

  color: ${({ theme }) => theme.colors.dark};

  @media (max-width: 768px) {
    font-size: 34px;
  }
`;

const Intro = styled.p`
  max-width: 750px;

  margin: auto;

  font-size: 18px;

  line-height: 1.8;

  color: ${({ theme }) => theme.colors.medium};
`;

const ContentGrid = styled.div`
  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 60px;

  align-items: center;

  margin-bottom: 90px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const ImageWrapper = styled.div`
  overflow: hidden;

  border-radius: 24px;

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);

  img {
    width: 100%;
    height: 500px;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 768px) {
    img {
      height: 350px;
    }
  }
`;

const StoryContent = styled.div``;

const StoryLabel = styled.h3`
  font-size: 28px;

  margin-bottom: 24px;

  color: ${({ theme }) => theme.colors.dark};
`;

const StoryText = styled.p`
  line-height: 1.9;

  color: ${({ theme }) => theme.colors.medium};

  margin-bottom: 18px;
`;

const SectionHeading = styled.h2`
  text-align: center;

  margin-bottom: 20px;

  font-size: 40px;

  color: ${({ theme }) => theme.colors.dark};

  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

const Description = styled.p`
  text-align: center;

  max-width: 950px;

  margin: 0 auto 20px;

  line-height: 1.9;

  color: ${({ theme }) => theme.colors.medium};
`;

const FeatureGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(3, 1fr);

  gap: 25px;

  margin-top: 50px;

  margin-bottom: 90px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.div`
  padding: 35px;

  border-radius: 20px;

  background: #fff;

  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-8px);
  }

  h3 {
    margin: 18px 0;
  }

  p {
    line-height: 1.8;
    color: ${({ theme }) => theme.colors.medium};
  }
`;

const IconWrap = styled.div`
  width: 65px;
  height: 65px;

  border-radius: 16px;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  color: white;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 28px;
`;

const MissionVisionGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(2, 1fr);

  gap: 25px;

  margin-bottom: 90px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MissionCard = styled.div`
  padding: 40px;
  border-radius: 24px;
  background: #f8fafc;
`;

const VisionCard = styled(MissionCard)``;

const CardIcon = styled.div`
  font-size: 34px;

  color: ${({ theme }) => theme.colors.secondary};

  margin-bottom: 20px;
`;

const StatsGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatCard = styled.div`
  text-align: center;
  padding: 30px;
  border-radius: 20px;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.secondary}
  );

  color: white;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  h2 {
    font-size: 38px;
    margin-bottom: 10px;
    text-align: center;
  }

  p {
    font-size: 14px;
    letter-spacing: 1px;
    text-align: center;
    margin: 0;
  }

  svg {
    margin-bottom: 12px;
  }

  @media (max-width: 768px) {
    padding: 20px;

    h2 {
      font-size: 28px;
    }

    p {
      font-size: 12px;
    }
  }
`;
