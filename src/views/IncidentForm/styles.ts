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
    margin: 20px auto;
  }
`;

export const HeaderTitle = styled.p`
  color: #fff;
  line-height: 1.6;
  font-size: 16px;
  font-weight: 700;

  @media (max-width: 1000px) {
    font-size: 14px;
  }
`;

export const Card = styled.div`
  width: 100%;
  max-width: 800px;
  background: #ffffff;
  border-radius: 8px;
  padding: 1.6rem 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

export const CardFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
`;

export const CardFixo = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
`;

export const Button = styled.button<{ $secondary?: boolean, $last?: boolean}>`
  padding: 10px 18px;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  font-family: "Poppins", sans-serif;

  border: ${({ $secondary }) =>
    $secondary ? "1px solid #ccc" : "none"};
  background: ${({ $secondary, $last }) =>
    $secondary ? "#ffffff" : $last ? "#05b805" :"#2F4FFF"};
  color: ${({ $secondary }) => ($secondary ? "#222" : "#fff")};
`;

export const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 1000px) {
    gap: 1.2rem;
  }
`;

export const StepHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 1rem;
  padding: 0.3rem;
  margin-right: -10px;
  margin-left: -10px;
  border-radius: 5px;
  background-color: #e6e6e6;
`;

export const StepTitle = styled.p`
  color: #222;
  font-size: 14px;
  font-family: "Raleway", sans-serif;
  font-weight: 800;
  border-radius: 4px;
  color: #3C3C3C;

  @media (max-width: 1000px) {
    font-size: 12.5px;
  }
`;

export const StepHeaderIcon = styled.img`
  width: 15px;
  height: 15px;

  @media (max-width: 1000px) {
    width: 13px;
    height: 13px;
  }
`;

export const QuestionContent = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Question = styled.p`
  color: #222;
  font-size: 14px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
`;

export const QuestionSpan = styled.span`
  color: #FF0000;
  font-size: 14px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
`;

export const SubQuestion = styled.p`
  color: #222;
  font-size: 13px;
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

export const QuestionSubtitle = styled.p`
  color: #FF0000;
  font-size: 10px;
  font-family: "Poppins", sans-serif;
  font-weight: 400;
  margin-top: -0.2rem;
  margin-bottom: 1rem;
`;

export const Option = styled.label`
  color: #222;
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 3px;
`;

export const Input = styled.input`
  color: #222;
  font-size: 16px;
  font-weight: 700;
`;