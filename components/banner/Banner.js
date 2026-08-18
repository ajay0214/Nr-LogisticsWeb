import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import {
  FiPhoneCall,
  FiArrowRight,
  FiVolume2,
  FiVolumeX,
} from "react-icons/fi";
const videos = [
  "/videos/video1.mp4",
  "/videos/video2.mp4",
];

const HeroBanner = () => {
  const heroRef = useRef(null);
  const videoRef = useRef(null);

  const [currentVideo, setCurrentVideo] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [muted, setMuted] = useState(true);

  /* Detect Hero Visibility */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.4,
      }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  /* Pause / Resume */
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible]);

  /* Auto Switch Videos */
  const handleVideoEnd = () => {
    setCurrentVideo((prev) =>
      prev === videos.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.load();

    if (isVisible) {
      video.play().catch(() => {});
    }
  }, [currentVideo, isVisible]);

  return (
    <HeroContainer ref={heroRef}>
      {/* Video Background */}

      <VideoWrapper>
        <Video
          ref={videoRef}
          autoPlay
          muted={muted}
          playsInline
          preload="auto"
          onEnded={handleVideoEnd}
        >
          <source
            src={videos[currentVideo]}
            type="video/mp4"
          />
        </Video>
      </VideoWrapper>

      {/* Overlay */}

      <Overlay />

      {/* Content */}

      <ContentContainer>
        <SubHeading>
          Welcome To NR LOGISTICS
        </SubHeading>

        <Heading>
          Reliable Logistics Solutions For Modern Businesses
        </Heading>

        <Description>
          Smart transportation, secure cargo handling,
          and efficient supply chain support tailored
          for your business growth.
        </Description>

        <ButtonWrapper>
          <PrimaryButton>
            Get Quote <FiArrowRight />
          </PrimaryButton>

          <SecondaryButton href="tel:+918822811492">
            <FiPhoneCall />
            Call Now
          </SecondaryButton>
        </ButtonWrapper>

        <StatsWrapper>
          <StatCard>
            <h3>On Time</h3>
            <p>Delivery</p>
          </StatCard>

          <StatCard>
            <h3>24/7</h3>
            <p>Support</p>
          </StatCard>

          <StatCard>
            <h3>Smart</h3>
            <p>Tracking</p>
          </StatCard>

          <StatCard>
            <h3>100%</h3>
            <p>Reliable</p>
          </StatCard>
        </StatsWrapper>
      </ContentContainer>

      {/* Audio Toggle */}

      <MuteButton
        onClick={() => setMuted(!muted)}
        aria-label="toggle audio"
      >
        {muted ? <FiVolumeX /> : <FiVolume2 />}
      </MuteButton>
    </HeroContainer>
  );
};

export default HeroBanner;

/* ========================= */
/* STYLES */
/* ========================= */

const HeroContainer = styled.section`
  position: relative;
  min-height: 100vh;
  margin-top: 85px;
  overflow: hidden;

  display: flex;
  align-items: center;
`;

const VideoWrapper = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`;

const Video = styled.video`
  position: absolute;

  top: 50%;
  left: 50%;

  width: 100vw;
  height: 56.25vw;

  min-width: 177.77vh;
  min-height: 100vh;

  transform: translate(-50%, -50%);

  object-fit: cover;

  @media (max-width: 768px) {
    width: auto;
    height: 100%;
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;

  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.72),
    rgba(0, 0, 0, 0.78)
  );

  z-index: 1;
`;

const ContentContainer = styled.div`
  position: relative;
  z-index: 2;

  width: 90%;
  max-width: 1200px;

  margin: 0 auto;

  color: white;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const SubHeading = styled.p`
  font-size: 14px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #f59e0b;
  margin-bottom: 12px;
  font-weight: 600;
`;

const Heading = styled.h1`
  font-size: 66px;
  line-height: 1.05;
  font-weight: 800;
  max-width: 780px;
  margin-bottom: 18px;

  @media (max-width: 992px) {
    font-size: 48px;
  }

  @media (max-width: 768px) {
    font-size: 32px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

const Description = styled.p`
  max-width: 650px;

  font-size: 17px;

  line-height: 1.8;

  margin-bottom: 28px;

  color: rgba(255, 255, 255, 0.85);

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled.button`
  background: linear-gradient(
    90deg,
    #0057ff,
    #00a8ff
  );

  color: white;

  border: none;

  padding: 16px 28px;

  border-radius: 14px;

  font-weight: 600;

  cursor: pointer;

  display: flex;
  align-items: center;
  gap: 10px;
`;

const SecondaryButton = styled.a`
  background: rgba(255, 255, 255, 0.12);

  color: white;

  padding: 16px 28px;

  border-radius: 14px;

  text-decoration: none;

  display: flex;
  align-items: center;
  gap: 10px;

  backdrop-filter: blur(10px);
`;

const StatsWrapper = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.12);

  backdrop-filter: blur(10px);

  border-radius: 14px;

  padding: 16px 20px;

  min-width: 120px;

  h3 {
    margin-bottom: 4px;
  }

  p {
    font-size: 12px;
    opacity: 0.8;
  }
`;

const MuteButton = styled.button`
  position: absolute;

  right: 20px;
  bottom: 20px;

  z-index: 10;

  width: 52px;
  height: 52px;

  border: none;
  border-radius: 50%;

  background: rgba(255, 255, 255, 0.15);

  backdrop-filter: blur(10px);

  color: white;

  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 22px;

  transition: 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
  }
`;