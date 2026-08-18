"use client";

import React, { useState } from "react";
import styled from "styled-components";
import { FiX, FiPlay, FiImage } from "react-icons/fi";
import Video1 from "../assets/Video1.mp4";
import Video2 from "../assets/Video2.mp4";
import Video3 from "../assets/Video3.mp4";

/* ===========================
   GALLERY DATA
=========================== */

const mediaItems = [
  {
    type: "image",
    src: "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/8ff00a00-767b-4fb3-8736-5eaf6fbe1f4b.jpg?v=1780937808",
  },
  {
    type: "image",
    src: "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/RKT_0502_JPG.jpg?v=1780937821",
  },
  {
    type: "video",
    src: Video3,
    local: true,
  },
  {
    type: "video",
    src: "/videos/video4.mp4",
    local: true,
  },
  {
    type: "video",
    src: Video1,
    local: true,
  },
  {
    type: "video",
    src: Video2,
    local: true,
  },
  {
    type: "video",
    src: Video3,
    local: true,
  },
  {
    type: "image",
    src: "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/WhatsApp_Image_2026-06-07_at_13.26.20_84067b9f-2cb3-4567-910a-f0d6943c41ce.jpg?v=1780937809",
  },
  {
    type: "image",
    src: "https://cdn.shopify.com/s/files/1/0851/4607/5431/files/RKT_0502_JPG.jpg?v=1780937821",
  },
];

/* ===========================
   COMPONENT
=========================== */

const Gallery = () => {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <Section id="gallery">
      <Container>
        <Header>
          <SubTitle>NR LOGISTICS</SubTitle>

          <h2>Gallery</h2>

          <Divider />

          <p>
            Explore our logistics operations, transportation network,
            warehouses, fleet movements, cargo handling, and successful
            deliveries through our image and video gallery.
          </p>
        </Header>

        <Grid>
          {mediaItems.map((item, index) => (
            <Card key={index} onClick={() => setActiveItem(item)}>
              {item.type === "image" ? (
                <ImageWrapper>
                  <img
                    src={item.src}
                    alt={`Gallery ${index + 1}`}
                    loading="lazy"
                  />

                  <Overlay>
                    <OverlayIcon>
                      <FiImage />
                    </OverlayIcon>
                  </Overlay>
                </ImageWrapper>
              ) : (
                <VideoWrapper>
                  {item.local ? (
                    <video
                      src={`${item.src}#t=0.1`}
                      muted
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <iframe
                      src={item.src}
                      title={`video-${index}`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  )}

                  <Overlay $alwaysVisible>
                    <OverlayIcon $play>
                      <FiPlay />
                    </OverlayIcon>
                  </Overlay>
                </VideoWrapper>
              )}
            </Card>
          ))}
        </Grid>

        {/* MODAL */}

        {activeItem && (
          <Modal onClick={() => setActiveItem(null)}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <CloseButton onClick={() => setActiveItem(null)}>
                <FiX />
              </CloseButton>

              {activeItem.type === "image" ? (
                <PreviewImage src={activeItem.src} alt="Gallery Preview" />
              ) : activeItem.local ? (
                <PreviewLocalVideo
                  src={activeItem.src}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <PreviewVideo
                  src={`${activeItem.src}?autoplay=1`}
                  title="Video Preview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </ModalContent>
          </Modal>
        )}
      </Container>
    </Section>
  );
};

export default Gallery;

/* ===========================
   STYLES
=========================== */

const Section = styled.section`
  padding: 100px 0;
  background: ${({ theme }) => theme.colors.lightBg};
`;

const Container = styled.div`
  width: 90%;
  max-width: 1300px;
  margin: auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 60px;

  h2 {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.darkText};
    font-size: 48px;
    margin-bottom: 15px;
  }

  p {
    max-width: 750px;
    margin: auto;
    color: ${({ theme }) => theme.colors.grayText};
    line-height: 1.9;
    font-size: 16px;
    font-family: ${({ theme }) => theme.fonts.body};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-bottom: 40px;

    h2 {
      font-size: 36px;
    }
  }
`;

const SubTitle = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  letter-spacing: 3px;
  margin-bottom: 10px;
  text-transform: uppercase;
`;

const Divider = styled.div`
  width: 90px;
  height: 4px;
  background: ${({ theme }) => theme.colors.primary};
  margin: 0 auto 25px;
  border-radius: 50px;
`;

/* MASONRY LAYOUT */

const Grid = styled.div`
  columns: 3;
  column-gap: 22px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    columns: 2;
    column-gap: 18px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    columns: 1;
  }
`;

const Card = styled.div`
  break-inside: avoid;
  margin-bottom: 22px;
  cursor: pointer;
  border-radius: 16px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.light};
  transition:
    transform 0.35s ease,
    box-shadow 0.35s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 32px rgba(7, 17, 32, 0.14);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 18px;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    display: block;
    transition: transform 0.45s ease;
  }

  &:hover {
    img {
      transform: scale(1.05);
    }

    > div {
      opacity: 1;
    }
  }
`;

const VideoWrapper = styled.div`
  position: relative;
  overflow: hidden;
  background: linear-gradient(160deg, #1a2332 0%, #0b1220 100%);

  iframe,
  video {
    width: 100%;
    border: none;
    display: block;
    aspect-ratio: 9 / 16;
    pointer-events: none;
    object-fit: cover;
    background: transparent;
    transition: transform 0.45s ease;
  }

  &:hover {
    iframe,
    video {
      transform: scale(1.04);
    }

    > div {
      background: rgba(0, 0, 0, 0.45);
    }

    > div > div {
      transform: scale(1.08);
      box-shadow: 0 10px 28px rgba(153, 189, 92, 0.45);
    }
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ $alwaysVisible }) =>
    $alwaysVisible
      ? "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.35) 100%)"
      : "rgba(0, 0, 0, 0.4)"};
  opacity: ${({ $alwaysVisible }) => ($alwaysVisible ? 1 : 0)};
  transition:
    opacity 0.3s ease,
    background 0.3s ease;

  display: flex;
  align-items: center;
  justify-content: center;
`;

const OverlayIcon = styled.div`
  width: ${({ $play }) => ($play ? "64px" : "58px")};
  height: ${({ $play }) => ($play ? "64px" : "58px")};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    color: white;
    font-size: ${({ $play }) => ($play ? "26px" : "24px")};
    margin-left: ${({ $play }) => ($play ? "3px" : "0")};
  }
`;

/* MODAL */

const Modal = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(7, 17, 32, 0.92);
  backdrop-filter: blur(6px);

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 24px;
  animation: fadeIn 0.25s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ModalContent = styled.div`
  width: 100%;
  max-width: 1100px;
  max-height: 90vh;
  position: relative;
  animation: scaleIn 0.28s ease;

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: -52px;
  right: 0;
  width: 44px;
  height: 44px;

  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: white;

  font-size: 22px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background 0.25s ease,
    transform 0.25s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.18);
    transform: rotate(90deg);
  }
`;

const PreviewImage = styled.img`
  width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 14px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
`;

const PreviewVideo = styled.iframe`
  width: 100%;
  height: 80vh;
  border: none;
  border-radius: 14px;
  background: #000;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 60vh;
  }
`;

const PreviewLocalVideo = styled.video`
  width: 100%;
  max-height: 90vh;
  margin: 0 auto;
  border-radius: 14px;
  background: #000;
  display: block;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
`;
