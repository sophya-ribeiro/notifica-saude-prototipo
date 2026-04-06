import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #f5f7fb;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.div`
  width: 800px;
  margin: 40px auto;
  padding: 0 24px;

  @media (max-width: 1000px) {
    width: 100%;
    padding: 0 2rem;
    margin: 24px auto;
  }
`;

export const Card = styled.div`
  width: 100%;
  max-width: 800px;
  background: #ffffff;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  @media (max-width: 1000px) {
    padding: 1.5rem 2rem;
    border-radius: 6px;
  }
`;

export const SuccessContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  text-align: center;

  @media (max-width: 1000px) {
    gap: 1rem;
  }
`;

export const Title = styled.p`
  font-size: 18px;
  font-weight: 700;
  font-family: "Raleway", sans-serif;
  color: #3c3c3c;

  @media (max-width: 1000px) {
    font-size: 16px;
  }
`;

export const Description = styled.p`
  font-size: 14px;
  font-family: "Raleway", sans-serif;
  font-weight: 500;
  color: #666;
  line-height: 1.5;
  max-width: 500px;

  @media (max-width: 1000px) {
    font-size: 13px;
    max-width: 100%;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 1.5rem;

  @media (max-width: 1000px) {
    flex-direction: column;
    width: 100%;
  }
`;

export const Button = styled.button<{ $secondary?: boolean }>`
  padding: 10px 18px;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  font-family: "Poppins", sans-serif;

  background: ${({ $secondary }) =>
    $secondary ? "#ffffff" : "#2F4FFF"};
  color: ${({ $secondary }) => ($secondary ? "#222" : "#fff")};
  border: ${({ $secondary }) =>
    $secondary ? "1px solid #ccc" : "none"};

  transition: all 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
`;