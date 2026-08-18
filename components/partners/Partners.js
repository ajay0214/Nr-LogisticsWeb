import React from "react";
import styled, { keyframes } from "styled-components";

const partners = [
  {
    name: "India Post",
    logo:
      "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/2_859a301d-0f88-4bf7-a135-963251ce2370.png?v=1779214914",
  },

  {
    name: "ICW",
    logo:
      "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/WhatsApp_Image_2026-06-07_at_11.36.12.jpg?v=1780823134",
  },

  {
    name: "Professional Couriers",
    logo:
      "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/3_90097610-ecbd-4d40-967b-611939652eaf.png?v=1779214914",
  },

  {
    name: "Indian Railways",
    logo:
      "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/4_a3203e68-2ec9-4e72-8d16-74328d6e91fc.png?v=1779214914",
  },
   {
    name: "DELHIVERY",
    logo:
      "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/WhatsApp_Image_2026-06-08_at_19.54.52.jpg?v=1780935449",
  },
];

const Partners = () => {
  return (
    <Section id="partners">
      <Container>
        <SubTitle>Trusted Network</SubTitle>

        <Title>Our Logistics Partners</Title>

        <Description>
          We collaborate with leading transportation and logistics
          organizations to ensure reliable, secure, and efficient
          delivery solutions across regions.
        </Description>

        <MarqueeWrapper>
          <FadeLeft />
          <FadeRight />

          <MarqueeTrack>
            {[...partners, ...partners].map((partner, index) => (
              <PartnerCard key={index}>
                <LogoContainer>
                  <Logo
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                  />
                </LogoContainer>

                <PartnerName>
                  {partner.name}
                </PartnerName>
              </PartnerCard>
            ))}
          </MarqueeTrack>
        </MarqueeWrapper>
      </Container>
    </Section>
  );
};

export default Partners;

/* ================= SECTION ================= */

const Section = styled.section`
  padding: 120px 0;

  background: linear-gradient(
    180deg,
    #f8fbff 0%,
    #ffffff 100%
  );

  overflow: hidden;
  position: relative;

  @media (max-width: 768px) {
    padding: 90px 0;
  }
`;

/* ================= CONTAINER ================= */

const Container = styled.div`
  width: 90%;
  max-width: 1280px;

  margin: auto;
`;

/* ================= SUBTITLE ================= */

const SubTitle = styled.p`
  text-align: center;

  font-size: 14px;
  font-weight: 700;

  letter-spacing: 3px;
  text-transform: uppercase;

  color: ${({ theme }) => theme.colors.secondary};

  margin-bottom: 14px;
`;

/* ================= TITLE ================= */

const Title = styled.h2`
  text-align: center;

  font-size: 46px;
  font-weight: 800;

   background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  margin-bottom: 18px;

  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 34px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

/* ================= DESCRIPTION ================= */

const Description = styled.p`
  max-width: 760px;

  margin: 0 auto 70px;

  text-align: center;

  font-size: 16px;
  line-height: 1.9;

  color: ${({ theme }) => theme.colors.grayText};

  @media (max-width: 768px) {
    font-size: 15px;

    margin-bottom: 45px;
  }
`;

/* ================= MARQUEE ================= */

const scroll = keyframes`
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
`;

const MarqueeWrapper = styled.div`
  position: relative;
  overflow: hidden;

  padding: 25px 0;
`;

const MarqueeTrack = styled.div`
  display: flex;
  align-items: center;

  width: max-content;

  animation: ${scroll} 28s linear infinite;

  will-change: transform;

  &:hover {
    animation-play-state: paused;
  }
`;

/* ================= FADE EFFECT ================= */

const FadeLeft = styled.div`
  position: absolute;

  top: 0;
  left: 0;

  width: 120px;
  height: 100%;

  z-index: 3;

  background: linear-gradient(
    to right,
    #f8fbff,
    transparent
  );

  @media (max-width: 768px) {
    width: 50px;
  }
`;

const FadeRight = styled.div`
  position: absolute;

  top: 0;
  right: 0;

  width: 120px;
  height: 100%;

  z-index: 3;

  background: linear-gradient(
    to left,
    #f8fbff,
    transparent
  );

  @media (max-width: 768px) {
    width: 50px;
  }
`;

/* ================= CARD ================= */

const PartnerCard = styled.div`
  min-width: 260px;

  margin-right: 28px;

  background: rgba(255, 255, 255, 0.95);

  border-radius: 24px;

  padding: 38px 28px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  border: 1px solid rgba(0, 0, 0, 0.05);

  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.06);

  backdrop-filter: blur(10px);

  transition: all 0.35s ease;

  position: relative;

  overflow: hidden;

  &:hover {
    transform: translateY(-10px);

    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.12);
  }

  &::before {
    content: "";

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
  }

  @media (max-width: 768px) {
    min-width: 200px;

    padding: 30px 20px;
  }
`;

/* ================= LOGO CONTAINER ================= */

const LogoContainer = styled.div`
  width: 100%;
  height: 120px;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 20px 10px;

  margin-bottom: 18px;

  background: #ffffff;

  border-radius: 18px;

  border: 1px solid rgba(0, 0, 0, 0.04);
`;

/* ================= LOGO ================= */

const Logo = styled.img`
  max-width: 170px;
  max-height: 80px;

  width: auto;
  height: auto;

  object-fit: contain;

  display: block;

  transition: transform 0.35s ease;

  filter: grayscale(10%);

  ${PartnerCard}:hover & {
    transform: scale(1.08);

    filter: grayscale(0%);
  }

  @media (max-width: 768px) {
    max-width: 120px;
    max-height: 60px;
  }
`;

/* ================= NAME ================= */

const PartnerName = styled.h3`
  font-size: 15px;
  font-weight: 700;

  text-align: center;

  color: ${({ theme }) => theme.colors.darkText};

  line-height: 1.6;

  margin-top: 5px;
`;