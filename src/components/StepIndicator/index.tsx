import { styled } from "@mui/material/styles";

type Props = {
  totalSteps: number;
  currentStep: number;
};

const Container = styled("div")({
  display: "flex",
  gap: 8,
  marginBottom: 10,
  marginTop: -10,
  marginLeft: -10,
  marginRight: -10
});

const StepBar = styled("div")<{ active: boolean }>(({ active }) => ({
  flex: 1,
  height: 3,
  borderRadius: 4,
  backgroundColor: active ? "#2F4FFF" : "#E0E0E0",
  transition: "all 0.3s ease",
}));

const StepIndicator = ({ totalSteps, currentStep }: Props) => {
  return (
    <Container>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <StepBar key={index} active={index === currentStep} />
      ))}
    </Container>
  );
};

export default StepIndicator;