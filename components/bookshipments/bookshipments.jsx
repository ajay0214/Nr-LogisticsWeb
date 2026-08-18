"use client";

import React, { useEffect, useState } from "react";
import styled from "styled-components";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  FiPackage,
  FiCalendar,
  FiUser,
  FiPhone,
  FiTruck,
  FiNavigation,
  FiSearch,
} from "react-icons/fi";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const defaultCenter = [26.1749, 91.7584];

const PRICE_PER_KM = 3;

const MapViewUpdater = ({ pickupCoords, dropCoords }) => {
  const map = useMap();

  useEffect(() => {
    if (pickupCoords && dropCoords) {
      map.fitBounds(L.latLngBounds([pickupCoords, dropCoords]), {
        padding: [40, 40],
      });
    } else if (pickupCoords) {
      map.setView(pickupCoords, 12);
    } else if (dropCoords) {
      map.setView(dropCoords, 12);
    }
  }, [map, pickupCoords, dropCoords]);

  return null;
};

const MapClickHandler = ({
  pickupCoords,
  setPickup,
  setPickupCoords,
  setDrop,
  setDropCoords,
}) => {
  useMapEvents({
    click: async (e) => {
      const lat = e.latlng.lat;

      const lon = e.latlng.lng;

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
        );

        const data = await response.json();

        if (!pickupCoords) {
          setPickupCoords([lat, lon]);

          setPickup(data.display_name);
        } else {
          setDropCoords([lat, lon]);

          setDrop(data.display_name);
        }
      } catch (error) {
        console.log(error);
      }
    },
  });

  return null;
};

const BookShipment = () => {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    weight: "",
    datetime: "",
  });

  const [errors, setErrors] = useState({});

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const [pickupCoords, setPickupCoords] = useState(null);

  const [dropCoords, setDropCoords] = useState(null);

  const [pickupResults, setPickupResults] = useState([]);

  const [dropResults, setDropResults] = useState([]);

  const [routeCoords, setRouteCoords] = useState([]);

  const [distance, setDistance] = useState("");

  const [duration, setDuration] = useState("");

  const [price, setPrice] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please fill out this field";
    } else if (!/^[A-Za-z\s]+$/.test(form.name)) {
      newErrors.name = "Please enter a valid name";
    }

    if (!form.mobile.trim()) {
      newErrors.mobile = "Please fill out this field";
    } else if (!/^[0-9]{10}$/.test(form.mobile)) {
      newErrors.mobile = "Please enter a valid mobile number";
    }

    if (!form.weight.trim()) {
      newErrors.weight = "Please fill out this field";
    } else if (!/^[0-9]+(\.[0-9]+)?$/.test(form.weight)) {
      newErrors.weight = "Please enter a valid weight";
    }

    if (!form.datetime.trim())
      newErrors.datetime = "Please fill out this field";

    if (!pickup.trim()) newErrors.pickup = "Please fill out this field";
    if (!drop.trim()) newErrors.drop = "Please fill out this field";

    return newErrors;
  };

  const searchLocation = async (query, type) => {
    if (!query) return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${query}`,
      );

      const data = await response.json();

      if (type === "pickup") {
        setPickupResults(data);
      } else {
        setDropResults(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const selectLocation = (place, type) => {
    const coords = [parseFloat(place.lat), parseFloat(place.lon)];

    if (type === "pickup") {
      setPickup(place.display_name);

      setPickupCoords(coords);

      setPickupResults([]);
    } else {
      setDrop(place.display_name);

      setDropCoords(coords);

      setDropResults([]);
    }
  };

  const geocodeLocation = async (query, type) => {
    if (!query.trim()) return;

    const hasCoords = type === "pickup" ? pickupCoords : dropCoords;

    if (hasCoords) return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`,
      );

      const data = await response.json();

      if (data.length > 0) {
        selectLocation(data[0], type);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!pickupCoords || !dropCoords) return;

    const fetchRoute = async () => {
      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${pickupCoords[1]},${pickupCoords[0]};${dropCoords[1]},${dropCoords[0]}?overview=full&geometries=geojson`,
        );

        const data = await response.json();

        if (!data.routes.length) return;

        const route = data.routes[0];

        const coordinates = route.geometry.coordinates.map((coord) => [
          coord[1],
          coord[0],
        ]);

        setRouteCoords(coordinates);

        const km = route.distance / 1000;

        setDistance(`${km.toFixed(2)} KM`);

        const mins = route.duration / 60;

        setDuration(`${Math.ceil(mins)} mins`);

        setPrice((km * PRICE_PER_KM).toFixed(2));
      } catch (error) {
        console.log(error);
      }
    };

    fetchRoute();
  }, [pickupCoords, dropCoords]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const message = `
🚚 *NEW SHIPMENT BOOKING*

👤 *Customer Name:* ${form.name}

📞 *Mobile Number:* ${form.mobile}

📦 *Shipment Weight:* ${form.weight} KG

📍 *Pickup Location:* ${pickup}

📍 *Drop Location:* ${drop}

📏 *Distance:* ${distance}

⏱ *Estimated Time:* ${duration}

💰 *Estimated Price:* INR ${price}

🗓 *Preferred Date & Time:* ${form.datetime}
`;

    const whatsappURL = `https://wa.me/918822811492?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <Page>
      <GlowCircleTop />

      <GlowCircleBottom />

      <Container>
        {/* LEFT */}

        <LeftSection>
          <Tag>SMART LOGISTICS BOOKING</Tag>

          <Title>Book Your Shipment</Title>

          <Subtitle>
            Experience smart logistics booking with live maps, automatic route
            calculation, distance-based pricing, and real-time location
            selection.
          </Subtitle>

          <FeatureList>
            <FeatureItem>
              <FiTruck />
              Live Route Preview
            </FeatureItem>

            <FeatureItem>
              <FiNavigation />
              OpenStreetMap Integration
            </FeatureItem>

            <FeatureItem>
              <FiPackage />
              Smart Pricing System
            </FeatureItem>
          </FeatureList>
        </LeftSection>

        {/* RIGHT */}

        <RightSection>
          <Form onSubmit={handleSubmit} noValidate>
            <Grid>
              {/* NAME */}

              <FieldWrap>
                <InputGroup>
                  <IconBox>
                    <FiUser />
                  </IconBox>

                  <Input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
                {errors.name && <ErrorText>{errors.name}</ErrorText>}
              </FieldWrap>

              {/* MOBILE */}

              <FieldWrap>
                <InputGroup>
                  <IconBox>
                    <FiPhone />
                  </IconBox>

                  <Input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number"
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
                {errors.mobile && <ErrorText>{errors.mobile}</ErrorText>}
              </FieldWrap>

              {/* WEIGHT */}

              <FieldWrap>
                <InputGroup>
                  <IconBox>
                    <FiPackage />
                  </IconBox>

                  <Input
                    type="number"
                    name="weight"
                    placeholder="Weight"
                    onChange={handleChange}
                    required
                  />

                  <KgLabel>KG</KgLabel>
                </InputGroup>
                {errors.weight && <ErrorText>{errors.weight}</ErrorText>}
              </FieldWrap>

              {/* DATE */}

              <FieldWrap>
                <InputGroup>
                  <IconBox>
                    <FiCalendar />
                  </IconBox>

                  <Input
                    type="datetime-local"
                    name="datetime"
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
                {errors.datetime && <ErrorText>{errors.datetime}</ErrorText>}
              </FieldWrap>
            </Grid>

            {/* PICKUP */}

            <SearchWrapper>
              <SearchBox>
                <FiSearch />

                <input
                  type="text"
                  placeholder="Search Pickup Location"
                  value={pickup}
                  onChange={(e) => {
                    setPickup(e.target.value);

                    searchLocation(e.target.value, "pickup");

                    if (errors.pickup) {
                      setErrors({
                        ...errors,
                        pickup: "",
                      });
                    }
                  }}
                  onBlur={() => geocodeLocation(pickup, "pickup")}
                />
              </SearchBox>
              {errors.pickup && <ErrorText>{errors.pickup}</ErrorText>}

              {pickupResults.length > 0 && (
                <SearchResults>
                  {pickupResults.map((item, index) => (
                    <ResultItem
                      key={index}
                      onClick={() => selectLocation(item, "pickup")}
                    >
                      {item.display_name}
                    </ResultItem>
                  ))}
                </SearchResults>
              )}
            </SearchWrapper>

            {/* DROP */}

            <SearchWrapper>
              <SearchBox>
                <FiSearch />

                <input
                  type="text"
                  placeholder="Search Drop Location"
                  value={drop}
                  onChange={(e) => {
                    setDrop(e.target.value);

                    searchLocation(e.target.value, "drop");

                    if (errors.drop) {
                      setErrors({
                        ...errors,
                        drop: "",
                      });
                    }
                  }}
                  onBlur={() => geocodeLocation(drop, "drop")}
                />
              </SearchBox>
              {errors.drop && <ErrorText>{errors.drop}</ErrorText>}

              {dropResults.length > 0 && (
                <SearchResults>
                  {dropResults.map((item, index) => (
                    <ResultItem
                      key={index}
                      onClick={() => selectLocation(item, "drop")}
                    >
                      {item.display_name}
                    </ResultItem>
                  ))}
                </SearchResults>
              )}
            </SearchWrapper>

            {/* MAP */}

            <StyledMapContainer>
              <MapContainer
                center={defaultCenter}
                zoom={10}
                style={{
                  height: "100%",
                  width: "100%",
                }}
              >
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapViewUpdater
                  pickupCoords={pickupCoords}
                  dropCoords={dropCoords}
                />
                <MapClickHandler
                  pickupCoords={pickupCoords}
                  setPickup={setPickup}
                  setPickupCoords={setPickupCoords}
                  setDrop={setDrop}
                  setDropCoords={setDropCoords}
                />

                {pickupCoords && (
                  <Marker position={pickupCoords}>
                    <Popup>Pickup Location</Popup>
                  </Marker>
                )}

                {dropCoords && (
                  <Marker position={dropCoords}>
                    <Popup>Drop Location</Popup>
                  </Marker>
                )}

                {routeCoords.length > 0 && <Polyline positions={routeCoords} />}
              </MapContainer>
            </StyledMapContainer>

            {/* SUMMARY */}

            <SummaryCard>
              <SummaryTitle>Shipment Summary</SummaryTitle>

              <SummaryRow>
                <span>Distance</span>

                <strong>{distance || "-"}</strong>
              </SummaryRow>

              <SummaryRow>
                <span>Estimated Time</span>

                <strong>{duration || "-"}</strong>
              </SummaryRow>

              <SummaryRow>
                <span>Estimated Price</span>

                <strong>INR {price || "0"}</strong>
              </SummaryRow>
            </SummaryCard>

            {/* BUTTON */}

            <Button type="submit">Confirm Booking</Button>
          </Form>
        </RightSection>
      </Container>
    </Page>
  );
};

export default BookShipment;

const Page = styled.section`
  position: relative;

  padding: 110px 0;

  overflow: hidden;

  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.lightBg},
    #ffffff
  );
`;

const GlowCircleTop = styled.div`
  position: absolute;

  top: -120px;
  right: -120px;

  width: 320px;
  height: 320px;

  background: ${({ theme }) => theme.colors.primary};

  opacity: 0.08;

  filter: blur(90px);

  border-radius: 50%;
`;

const GlowCircleBottom = styled.div`
  position: absolute;

  bottom: -150px;
  left: -120px;

  width: 320px;
  height: 320px;

  background: ${({ theme }) => theme.colors.secondary};

  opacity: 0.08;

  filter: blur(90px);

  border-radius: 50%;
`;

const Container = styled.div`
  width: 90%;

  max-width: 1300px;

  margin: auto;

  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 50px;

  align-items: flex-start;

  position: relative;

  z-index: 2;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const LeftSection = styled.div`
  @media (max-width: 992px) {
    text-align: center;
  }
`;

const Tag = styled.div`
  display: inline-block;

  padding: 10px 18px;

  border-radius: 40px;

  background: rgba(78, 136, 177, 0.1);

  color: ${({ theme }) => theme.colors.secondary};

  font-size: 13px;

  font-weight: 700;

  letter-spacing: 1px;

  margin-bottom: 22px;
`;

const Title = styled.h2`
  font-size: 54px;

  line-height: 1.15;

  margin-bottom: 22px;

  font-weight: 800;

  color: ${({ theme }) => theme.colors.darkText};

  @media (max-width: 768px) {
    font-size: 38px;
  }
`;

const Subtitle = styled.p`
  font-size: 16px;

  line-height: 1.9;

  color: ${({ theme }) => theme.colors.grayText};

  max-width: 540px;

  margin-bottom: 35px;
`;

const FeatureList = styled.div`
  display: flex;

  flex-direction: column;

  gap: 18px;
`;

const FeatureItem = styled.div`
  display: flex;

  align-items: center;

  gap: 14px;

  font-size: 15px;

  font-weight: 600;

  svg {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const RightSection = styled.div`
  background: rgba(255, 255, 255, 0.95);

  padding: 40px;

  border-radius: 28px;

  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 24px;
  }
`;

const Form = styled.form`
  display: flex;

  flex-direction: column;
`;

const Grid = styled.div`
  display: grid;

  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);

  gap: 22px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InputGroup = styled.div`
  display: flex;

  align-items: center;

  gap: 12px;

  background: #fff;

  border-radius: 16px;

  padding: 14px 16px;

  border: 1px solid rgba(0, 0, 0, 0.08);
`;

const IconBox = styled.div`
  width: 44px;
  height: 44px;

  border-radius: 14px;

  display: flex;

  align-items: center;

  justify-content: center;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary},
    ${({ theme }) => theme.colors.primary}
  );

  color: white;
`;

const Input = styled.input`
  width: 100%;

  border: none;

  outline: none;

  background: transparent;
`;

const KgLabel = styled.span`
  font-size: 12px;

  font-weight: 700;

  color: ${({ theme }) => theme.colors.primary};
`;

const SearchWrapper = styled.div`
  position: relative;

  margin-top: 20px;
`;

const SearchBox = styled.div`
  display: flex;

  align-items: center;

  gap: 12px;

  padding: 16px;

  border-radius: 16px;

  background: white;

  border: 1px solid rgba(0, 0, 0, 0.08);

  input {
    width: 100%;

    border: none;

    outline: none;
  }
`;

const SearchResults = styled.div`
  position: absolute;

  top: 105%;

  width: 100%;

  max-height: 240px;

  overflow-y: auto;

  background: white;

  border-radius: 16px;

  z-index: 999;

  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
`;

const ResultItem = styled.div`
  padding: 14px 18px;

  cursor: pointer;

  font-size: 14px;

  transition: 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.lightBg};
  }
`;

const StyledMapContainer = styled.div`
  height: 420px;

  overflow: hidden;

  border-radius: 24px;

  margin-top: 30px;
`;

const SummaryCard = styled.div`
  margin-top: 24px;

  background: #fff;

  padding: 24px;

  border-radius: 22px;

  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
`;

const SummaryTitle = styled.h3`
  margin-bottom: 18px;
`;

const SummaryRow = styled.div`
  display: flex;

  justify-content: space-between;

  margin-bottom: 14px;
`;

const Button = styled.button`
  margin-top: 35px;

  padding: 18px;

  border: none;

  border-radius: 16px;

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.secondary}
  );

  color: white;

  font-size: 16px;

  font-weight: 700;

  cursor: pointer;

  transition: 0.35s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

const FieldWrap = styled.div`
  display: flex;
  flex-direction: column;
`;

const ErrorText = styled.span`
  color: #e63946;
  font-size: 12px;
  margin-top: 6px;
  margin-left: 4px;
`;
