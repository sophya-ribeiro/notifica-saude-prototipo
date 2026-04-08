import styled from "styled-components";

/* CONTAINER */
export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #f4f4f4;
  display: flex;
  flex-direction: column;
`;

/* HEADER (reutilizado padrão) */
export const Header = styled.div`
  height: 80px;
  background: linear-gradient(90deg, #2f4fff 0%, #1d2fd6 100%);
  display: flex;
  align-items: center;
  padding: 0 10rem;
`;

/* LOGO */
export const Logo = styled.img`
  height: 36px;
  width: 90px;
  cursor: pointer;
`;

/* CONTENT */
export const Content = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
`;

/* CARD */
export const LoginCard = styled.div`
  width: 800px;
  background: #fff;
  border-radius: 16px;
  display: flex;
  padding: 40px;
  gap: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);

  @media (max-width: 900px) {
    flex-direction: column;
    width: 100%;
  }
`;

/* LEFT */
export const LeftSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 15px;
`;

/* RIGHT */
export const RightSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;

  label {
    font-family: "Inter", sans-serif;
    color: #222;
    font-size: 14px;
  }
`;

/* TITLE */
export const Title = styled.h2`
  font-family: "Raleway", sans-serif;
  color: #2f4fff;
  font-weight: 800;
  margin: 10px 0;
  font-size: 20px;
`;

export const Line = styled.div`
  width: 150px;
  height: 1px;
  background: #2f4fff;
  border-radius: 2px;
  margin-bottom: 12px;
`;

/* SUBTITLE */
export const Subtitle = styled.p`
  font-family: "Poppins", sans-serif;
  color: #222;
  font-size: 14px;
  font-weight: 500;

  span {
    cursor: pointer;
    max-width: 50px;
    font-weight: 500;
  }
`;

/* INPUT */
export const Input = styled.input`
  padding: 12px;
  border-radius: 8px;
  border: 1.5px solid #ccc;
  font-family: "Inter", sans-serif;

  &:focus {
    outline: none;
    border-color: #2f4fff;
  }
`;

/* LINK */
export const LinkText = styled.span`
  font-size: 13px;
  color: #2f4fff;
  cursor: pointer;
  font-family: "Poppins", sans-serif;
`;

/* BUTTON */
export const Button = styled.button`
  margin-top: 10px;
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(90deg, #2f4fff 0%, #1d2fd6 100%);
  color: #fff;
  font-family: "Poppins", sans-serif;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  text-align: center;
  transition: 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;