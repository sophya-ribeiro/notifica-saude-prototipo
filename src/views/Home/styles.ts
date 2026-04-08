import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #f4f4f4;
  display: flex;
  flex-direction: column;
`;

export const Row = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.2rem;
  margin-top: 1rem;

  @media (max-width: 1000px) {
    margin-top: 0;
  }
`;

export const Header = styled.div`
  height: 80px;
  background: linear-gradient(90deg, #2f4fff 0%, #1d2fd6 100%);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10rem;

  @media (max-width: 1000px) {
    height: 60px;
  }
`;

export const Logo = styled.img`
  height: 36px;
  width: 90px;
  cursor: pointer;

  @media (max-width: 1000px) {
    height: 27px;
    width: 70px;
  }
`;

export const Content = styled.div`
  max-width: 73%;
  margin: 40px auto;
  padding: 0 24px;

  @media (max-width: 1000px) {
    max-width: 100%;
    margin: 20px auto;
  }
`;

export const Title = styled.h2`
  color: #2f4fff;
  margin-bottom: 12px;
  font-size: 20px;
  font-family: "Poppins", sans-serif !important;
  font-weight: 800;

  @media (max-width: 1000px) {
    font-size: 18px;
    font-family: "Poppins", sans-serif !important;
  }
`;

export const Text = styled.p`
  color: #333;
  line-height: 1.3;
  font-size: 15px;
  font-family: "Poppins", sans-serif !important;
  font-weight: 400;
  text-align: justify;
  margin-bottom: 16px;

  @media (max-width: 1000px) {
    font-size: 13px;
    font-family: "Poppins", sans-serif !important;
  }
`;

export const AccessTitle = styled.p`
  color: #222;
  line-height: 1.6;
  font-size: 16px;
  font-family: "Poppins", sans-serif !important;
  font-weight: 700;

  @media (max-width: 1000px) {
    line-height: 1.6;
    font-size: 14px;
    font-family: "Poppins", sans-serif !important;
  }
`;

export const Subtitle = styled.p`
  color: #222;
  font-size: 15px;
  font-family: "Poppins", sans-serif !important;
  font-weight: 400;

  @media (max-width: 1000px) {
    font-size: 13px;
    font-family: "Poppins", sans-serif !important;
  }
`;

export const CardTitle = styled.p`
  line-height: 1.6;
  font-size: 16px;
  font-family: "Poppins", sans-serif !important;
  font-weight: 700;
`;

export const CardSubtitle = styled.p`
  font-size: 13px;
  font-family: "Poppins", sans-serif !important;
  font-weight: 400;
`;

export const AccessSection = styled.div`
  margin-top: 40px;
`;

export const CardsContainer = styled.div`
  display: flex;
  gap: 24px;
  margin-top: 3rem;

  @media (max-width: 1000px) {
    flex-direction: column;
    gap: 16px;
  }
`;

export const Card = styled.div<{ $variant: "citizen" | "professional" }>`
  display: flex;
  flex-direction: column;
  width: 50%;
  height: 90px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: transparent;

  color: #222;
  
  border: 2px solid
    ${({ $variant }) =>
    $variant === "citizen" ? "#F68B2D" : "#3FA35C"};

  transition: all 0.2s ease;

  &:hover {
  background-color: ${({ $variant }) =>
    $variant === "citizen" ? "#F68B2D" : "#3FA35C"};
    color: #fff;
  }

  &:hover ${CardTitle},
  &:hover ${CardSubtitle} {
    color: #fff;
  }

  @media (max-width: 1000px) {
    width: 100%;
    height: 80px;
  }
`;