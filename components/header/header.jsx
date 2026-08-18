"use client";

import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import {
  FiMenu,
  FiX,
  FiPhoneCall,
  FiPhone,
  FiUser,
  FiLogIn,
  FiUserPlus,
  FiLogOut,
  FiLayout,
} from "react-icons/fi";

import Link from "next/link";
const HeaderContainer = styled.header`
  position: fixed;
  top: ${({ isVisible }) => (isVisible ? "0" : "-120px")};
  left: 0;
  width: 100%;
  height: 90px;

  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(12px);

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 5%;

  z-index: 1000;

  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);

  transition: all 0.4s ease;

  @media (max-width: 768px) {
    height: 80px;
    padding: 0 18px;
  }
`;

const LogoSection = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
`;

const LogoVideo = styled.video`
  height: 72px;
  width: auto;
  display: block;
  object-fit: contain;
  background: transparent;

  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.03);
  }

  @media (max-width: 768px) {
    height: 56px;
  }

  @media (max-width: 480px) {
    height: 50px;
  }
`;

const NavMenu = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 992px) {
    display: none;
  }
`;

const NavItem = styled(Link)`
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  color: ${({ theme }) => theme.colors.darkText};

  position: relative;

  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.secondary},
      ${({ theme }) => theme.colors.primary}
    );

    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;

    transform: translateY(-1px);
  }

  &::after {
    content: "";

    position: absolute;
    left: 0;
    bottom: -7px;

    width: 0%;
    height: 2px;

    border-radius: 20px;

    background: ${({ theme }) => theme.colors.secondary};

    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const CallButton = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 18px;
  border-radius: 10px;

  font-size: 14px;
  font-weight: 600;

  border: 1px solid rgba(0, 0, 0, 0.05);

  /* ✅ DEFAULT STATE (KEEP YOUR GRADIENT TEXT) */
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  transition: all 0.3s ease;
  cursor: pointer;

  /* optional subtle effect */
  box-shadow: none;

  &:hover {
    /* ❗ IMPORTANT: reset text gradient mode */
    -webkit-background-clip: initial;
    -webkit-text-fill-color: ${({ theme }) => theme.colors.white};
    background-clip: initial;

    /* ✅ real button background on hover */
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.secondary},
      ${({ theme }) => theme.colors.primary}
    );

    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;
const QuoteButton = styled.button`
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.secondary}
  );

  color: ${({ theme }) => theme.colors.white};

  padding: 12px 24px;

  border-radius: 10px;

  font-size: 14px;
  font-weight: 600;

  border: none;
  outline: none;
  cursor: pointer;

  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};

    transform: translateY(-2px);

    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenuButton = styled.div`
  display: none;

  width: 45px;
  height: 45px;

  border-radius: 10px;

  background: ${({ theme }) => theme.colors.lightBg};

  align-items: center;
  justify-content: center;

  font-size: 24px;
  cursor: pointer;

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  -webkit-background-clip: text;

  -webkit-text-fill-color: transparent;

  background-clip: text;

  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.white};
  }

  @media (max-width: 992px) {
    display: flex;
  }
`;

const MobileNav = styled.div`
  position: absolute;

  top: 80px;
  left: 0;

  width: 100%;

  background: rgba(255, 255, 255, 0.98);

  backdrop-filter: blur(10px);

  display: flex;
  flex-direction: column;

  padding: ${({ isOpen }) => (isOpen ? "20px" : "0 20px")};

  max-height: ${({ isOpen }) => (isOpen ? "500px" : "0")};

  overflow: hidden;

  opacity: ${({ isOpen }) => (isOpen ? "1" : "0")};

  pointer-events: ${({ isOpen }) => (isOpen ? "all" : "none")};

  box-shadow: ${({ isOpen }) =>
    isOpen ? "0 12px 25px rgba(0,0,0,0.08)" : "none"};

  transition: all 0.35s ease;

  @media (min-width: 993px) {
    display: none;
  }
`;

const MobileNavItem = styled.div`
  padding: 16px 0;

  font-size: 16px;
  font-weight: 600;

  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  cursor: pointer;

  color: ${({ theme }) => theme.colors.darkText};

  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
    padding-left: 6px;
  }
`;

const MobileQuoteButton = styled.button`
  margin-top: 20px;

  background: ${({ theme }) => theme.colors.secondary};

  color: ${({ theme }) => theme.colors.white};

  padding: 14px;

  border-radius: 10px;

  font-size: 15px;
  font-weight: 600;

  border: none;
  cursor: pointer;

  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }
`;

const UserMenuWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  z-index: 1001;
`;

const UserIconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  border: 1px solid
    ${({ theme, isOpen }) =>
      isOpen ? theme.colors.primary : "rgba(0, 0, 0, 0.08)"};
  background: ${({ theme, isOpen }) =>
    isOpen ? theme.colors.lightBg : theme.colors.white};
  color: ${({ theme, isOpen }) =>
    isOpen ? theme.colors.primary : theme.colors.darkText};
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  outline: none;

  &:hover {
    background: ${({ theme }) => theme.colors.lightBg};
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  &:active {
    transform: translateY(0);
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 60px;
  right: 0;
  width: 220px;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 8px 0;
  display: ${({ isOpen }) => (isOpen ? "block" : "none")};
  animation: slideDown 0.25s ease-out;
  z-index: 1002;

  &::before {
    content: "";
    position: absolute;
    top: -6px;
    right: 18px;
    width: 10px;
    height: 10px;
    background: ${({ theme }) => theme.colors.white};
    transform: rotate(45deg);
    border-left: 1px solid rgba(0, 0, 0, 0.06);
    border-top: 1px solid rgba(0, 0, 0, 0.06);
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    top: 55px;
    right: -10px;
  }
`;

const DropdownItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme, isDanger }) =>
    isDanger ? theme.colors.danger : theme.colors.darkText};
  cursor: pointer;
  transition: all 0.2s ease;

  svg {
    font-size: 16px;
    color: ${({ theme, isDanger }) =>
      isDanger ? theme.colors.danger : theme.colors.grayText};
    transition: color 0.2s ease;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.lightBg};
    color: ${({ theme, isDanger }) =>
      isDanger ? theme.colors.danger : theme.colors.primary};

    svg {
      color: ${({ theme, isDanger }) =>
        isDanger ? theme.colors.danger : theme.colors.primary};
    }
  }
`;

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const userMenuRef = useRef(null);
  const mobileMenuButtonRef = useRef(null);
  const mobileNavRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }

      const isMobileNavClick =
        mobileNavRef.current && mobileNavRef.current.contains(event.target);
      const isMobileButtonClick =
        mobileMenuButtonRef.current &&
        mobileMenuButtonRef.current.contains(event.target);

      if (!isMobileNavClick && !isMobileButtonClick) {
        setMobileNavOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");

      setTimeout(() => {
        const section = document.getElementById(id);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
          });
        }
      }, 100);
    }
  }, [location]);

  const [isMobileNavOpen, setMobileNavOpen] = useState(false);

  const [isVisible, setIsVisible] = useState(true);

  const [prevScrollPos, setPrevScrollPos] = useState(window.scrollY);

  const toggleMobileNav = () => {
    setMobileNavOpen((prev) => !prev);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setMobileNavOpen(false);
  };

  const handleScrollSection = (id) => {
    if (window.location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }

    const section = document.getElementById(id);

    if (section) {
      const yOffset = -90;

      const y =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }

    setMobileNavOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;

      setIsVisible(currentScrollPos < prevScrollPos || currentScrollPos < 50);

      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  const goHome = () => {
    navigate("/");

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);

    setMobileNavOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setIsDropdownOpen(false);
      navigate("/login");
      setMobileNavOpen(false);
    } catch (error) {
      console.error("Failed to log out:", error);
    }
  };

  return (
    <HeaderContainer isVisible={isVisible}>
      <LogoSection onClick={() => navigate("/")}>
        <LogoVideo autoPlay muted loop playsInline preload="auto">
          <source
            src="https://cdn.shopify.com/videos/c/o/v/81f4852927e649af8d38f9e1ab44626d.mp4"
            type="video/mp4"
          />
        </LogoVideo>
      </LogoSection>

      <NavMenu>
        <NavItem href="/home">Home</NavItem>

        <NavItem href="/about">About</NavItem>
        <NavItem href="/service">Services</NavItem>
        <NavItem href="/whysection">Why Us</NavItem>

        <NavItem href="/contact">Contact</NavItem>

        <NavItem href="/gallery">Gallery</NavItem>
        <NavItem href="/track">Track</NavItem>
      </NavMenu>

      <RightSection>
        <CallButton href="tel:+918822811492">
          <FiPhoneCall />
          +91 8822811492
        </CallButton>
        <CallButton href="tel:+913613180034">
          <FiPhone />
          +91 3613180034
        </CallButton>

        <QuoteButton onClick={() => navigate("/book-shipment")}>
          Book
        </QuoteButton>

        <MobileMenuButton ref={mobileMenuButtonRef} onClick={toggleMobileNav}>
          {isMobileNavOpen ? <FiX /> : <FiMenu />}
        </MobileMenuButton>
      </RightSection>

      <MobileNav ref={mobileNavRef} isOpen={isMobileNavOpen}>
        <MobileNavItem onClick={goHome}>Home</MobileNavItem>

        <MobileNavItem onClick={() => handleScrollSection("about")}>
          About
        </MobileNavItem>

        <MobileNavItem
          onClick={() => {
            navigate("/services");
            setMobileNavOpen(false);
          }}
        >
          Services
        </MobileNavItem>

        <MobileNavItem onClick={() => handleScrollSection("whychooseus")}>
          Why Choose Us
        </MobileNavItem>

        <MobileNavItem onClick={() => handleScrollSection("contact")}>
          Contact
        </MobileNavItem>

        <MobileNavItem
          onClick={() => {
            navigate("/gallery");
            setMobileNavOpen(false);
          }}
        >
          Gallery
        </MobileNavItem>

        <MobileNavItem
          onClick={() => {
            navigate("/track");
            setMobileNavOpen(false);
          }}
        >
          Track Shipment
        </MobileNavItem>

        <MobileQuoteButton
          onClick={() => {
            navigate("/book-shipment");
            setMobileNavOpen(false);
          }}
        >
          Book Shipment
        </MobileQuoteButton>
      </MobileNav>
    </HeaderContainer>
  );
};
export default Header;
