import React, { useState } from "react";
import styled from "styled-components";
import {
  FiSend,
  FiUser,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

const Quote = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    from: "",
    to: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "918822811492"; // WhatsApp format (no +)

    const message = `
📦 NEW QUOTE REQUEST

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
From: ${form.from}
To: ${form.to}
Message: ${form.message || "N/A"}
    `;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <Page>
      <Container>

        {/* LEFT */}
        <Left>
          <Title>Request a Quote</Title>

          <Subtitle>
            Get fast & reliable logistics pricing from NR LOGISTICS
          </Subtitle>

          <InfoBox>
            <p>✔ Fast response within 24 hours</p>
            <p>✔ Transparent pricing</p>
            <p>✔ Door-to-door logistics support</p>
          </InfoBox>

          {/* ADDRESS + MAP */}
          <AddressBox>
            <h4>
              <FiMapPin /> Our Address
            </h4>

            <p>
              12, Janpath Lane, Opp PC Jewellers, Ulubari, Guwahati 781007
            </p>

            <MapWrapper>
              <iframe
                title="NR Logistics Location"
                src="https://www.google.com/maps?q=12+Janpath+Lane,+Ulubari,+Guwahati+781007&output=embed"
                allowFullScreen
                loading="lazy"
              />
            </MapWrapper>
          </AddressBox>

        </Left>

        {/* RIGHT */}
        <Right>
          <Form onSubmit={handleSubmit}>
            <InputGroup>
              <FiUser />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                required
              />
            </InputGroup>

            <InputGroup>
              <FiPhone />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                required
              />
            </InputGroup>

            <InputGroup>
              <FiMail />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={handleChange}
              />
            </InputGroup>

            <InputGroup>
              <FiMapPin />
              <input
                type="text"
                name="from"
                placeholder="Pickup Location"
                onChange={handleChange}
                required
              />
            </InputGroup>

            <InputGroup>
              <FiMapPin />
              <input
                type="text"
                name="to"
                placeholder="Delivery Location"
                onChange={handleChange}
                required
              />
            </InputGroup>

            <TextArea
              name="message"
              placeholder="Shipment Details (optional)"
              onChange={handleChange}
            />

            <Button type="submit">
              Send Request <FiSend />
            </Button>
          </Form>
        </Right>

      </Container>
    </Page>
  );
};

export default Quote;

/* PAGE */
const Page = styled.div`
  padding: 110px 0;
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.lightBg},
    #ffffff
  );

  @media (max-width: 768px) {
    padding: 80px 0;
  }
`;

/* CONTAINER */
const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: auto;

  display: flex;
  gap: 50px;
  align-items: flex-start;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 30px;
  }
`;

/* LEFT */
const Left = styled.div`
  flex: 1;

  @media (max-width: 768px) {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

/* RIGHT */
const Right = styled.div`
  flex: 1;

  background: #ffffff;
  padding: 32px;
  border-radius: 18px;

  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);

  @media (max-width: 768px) {
    width: 100%;
    max-width: 420px;
    padding: 24px;
  }
`;

/* TITLE */
const Title = styled.h2`
  font-size: 42px;
  font-weight: 800;
  margin-bottom: 12px;

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

/* SUBTITLE */
const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.grayText};
  margin-bottom: 22px;
  font-size: 15px;
  line-height: 1.7;
`;

/* INFO BOX */
const InfoBox = styled.div`
  background: #ffffff;
  padding: 22px;
  border-radius: 14px;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.04);

  margin-bottom: 20px;

  p {
    margin-bottom: 10px;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.dark};
  }
`;

/* ADDRESS BOX */
const AddressBox = styled.div`
  margin-top: 20px;
  padding: 20px;

  background: #fff;
  border-radius: 14px;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.04);

  text-align: left;

  h4 {
    display: flex;
    align-items: center;
    gap: 8px;

    font-size: 16px;
    margin-bottom: 10px;
    color: ${({ theme }) => theme.colors.primary};
  }

  p {
    font-size: 14px;
    margin-bottom: 15px;
    color: ${({ theme }) => theme.colors.dark};
  }

  @media (max-width: 768px) {
    text-align: center;

    h4 {
      justify-content: center;
    }
  }
`;

/* MAP */
const MapWrapper = styled.div`
  width: 100%;
  height: 220px;

  border-radius: 12px;
  overflow: hidden;

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

/* FORM */
const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

/* INPUT */
const InputGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  padding: 14px;
  border-radius: 10px;

  border: 1px solid rgba(0, 0, 0, 0.08);

  svg {
    color: ${({ theme }) => theme.colors.primary};
  }

  input {
    border: none;
    outline: none;
    width: 100%;
    font-size: 14px;
  }
`;

/* TEXTAREA */
const TextArea = styled.textarea`
  padding: 14px;
  border-radius: 10px;

  border: 1px solid rgba(0, 0, 0, 0.08);

  min-height: 130px;
  resize: none;
  font-size: 14px;
  outline: none;
`;

/* BUTTON */
const Button = styled.button`
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.secondary}
  );

  color: white;
  padding: 14px;
  border: none;
  border-radius: 12px;

  font-weight: 600;
  cursor: pointer;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;

  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;