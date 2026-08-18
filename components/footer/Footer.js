
import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <FooterSection>
      <Container>
        <Grid>
          {/* COMPANY INFO */}

          <Column>
            <LogoWrapper>
              <img
                src="https://cdn.shopify.com/s/files/1/0851/4607/5431/files/Untitled_design.png?v=1779174648"
                alt="NR LOGISTICS"
              />
            </LogoWrapper>

            <Text>
              Redefining logistics with reliability, innovation, and
              transparency. We move your business forward with trust,
              precision, and world-class transportation solutions.
            </Text>
          </Column>

          {/* MAIN NAVIGATION */}

          <Column>
            <Title>Quick Links</Title>

            <FooterLink to="/">Home</FooterLink>

            <FooterLink to="/about">About Us</FooterLink>

            <FooterLink to="/services">Services</FooterLink>

            <FooterLink to="/quote">Get Quote</FooterLink>

            <FooterLink to="/contact">Contact</FooterLink>
          </Column>

          {/* SERVICES */}

          <Column>
            <Title>Our Services</Title>

            <ServiceItem>Air Cargo</ServiceItem>

            <ServiceItem>Surface Cargo</ServiceItem>

            <ServiceItem>Freight Transport</ServiceItem>

            <ServiceItem>Automobile Transport</ServiceItem>

            <ServiceItem>Express Delivery</ServiceItem>
          </Column>

          {/* CAREERS & FRANCHISE */}

          <Column>
            <Title>Business Opportunities</Title>

            <FooterLink to="/careers">
              Careers
            </FooterLink>

            <FooterLink to="/franchise-enquiry">
              Franchise Enquiry
            </FooterLink>
          </Column>
        </Grid>

        <Bottom>
          <Copyright>
            © {new Date().getFullYear()} NR LOGISTICS. All Rights
            Reserved.
          </Copyright>

          <DevCredit>
            <a
              href="https://pragantechsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Designed & Developed by Pragan Tech Solutions
            </a>
          </DevCredit>

          <HiddenAdminDot
              to="/rate-calculator?admin=1"
              aria-hidden="true"
              tabIndex={-1}
            >
              ---
            </HiddenAdminDot>
        </Bottom>
      </Container>
    </FooterSection>
  );
};

export default Footer;

/* ========================================= */
/* STYLES */
/* ========================================= */
const HiddenAdminDot = styled(Link)`
  color: rgba(255, 255, 255, 0.15);
  text-decoration: none;
  margin-left: 4px;
  cursor: default;
  user-select: none;

  &:hover {
    color: rgba(255, 255, 255, 0.15);
  }
`; 
const FooterSection = styled.footer`
  background: linear-gradient(
    135deg,
    #0f172a 0%,
    #111827 100%
  );

  color: white;

  padding: 80px 0 20px;

  @media (max-width: 768px) {
    padding: 60px 0 20px;
  }
`;

const Container = styled.div`
  width: 90%;
  max-width: 1280px;
  margin: auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: 45px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 35px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
`;

const LogoWrapper = styled.div`
  margin-bottom: 18px;

  img {
    width: 180px;
    background: white;
    padding: 12px;
    border-radius: 14px;
    display: block;
  }

  @media (max-width: 600px) {
    display: flex;
    justify-content: center;
  }
`;

const Text = styled.p`
  font-size: 14px;
  line-height: 1.9;
  color: rgba(255, 255, 255, 0.72);
  max-width: 330px;

  @media (max-width: 600px) {
    margin: auto;
  }
`;

const Title = styled.h3`
  font-size: 18px;
  color: white;
  margin-bottom: 22px;
  position: relative;
  display: inline-block;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -8px;
    width: 45px;
    height: 3px;
    border-radius: 20px;

    background: ${({ theme }) =>
      theme.colors.primary};
  }

  @media (max-width: 600px) {
    &::after {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const FooterLink = styled(Link)`
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  margin-bottom: 14px;
  font-size: 14px;
  transition: all 0.3s ease;
  width: fit-content;

  &:hover {
    color: ${({ theme }) =>
      theme.colors.primary};

    transform: translateX(5px);
  }

  @media (max-width: 600px) {
    width: 100%;

    &:hover {
      transform: none;
    }
  }
`;

const ServiceItem = styled.p`
  font-size: 14px;
  margin-bottom: 14px;
  color: rgba(255, 255, 255, 0.72);
`;

const Bottom = styled.div`
  margin-top: 55px;

  border-top: 1px solid
    rgba(255, 255, 255, 0.08);

  padding-top: 22px;

  text-align: center;
`;

const Copyright = styled.p`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.55);
`;

const DevCredit = styled.p`
  margin-top: 8px;

  font-size: 13px;

  a {
    color: rgba(255, 255, 255, 0.55);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

