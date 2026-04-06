import { useState } from "react";
import { Container, Card, CardFooter, Button, Content, HeaderTitle } from "./styles";
import type { FormData } from "./types";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Step4 from "./steps/Step4";
import Footer from "../../components/Footer";
import LogoImg from "../../assets/logo.png";
import { AccessTitle, Header, Logo, Subtitle } from "../Home/styles";
import { useNavigate } from "react-router-dom";
import StepIndicator from "../../components/StepIndicator";

const IncidentFormView = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>({});

  const steps = [
    <Step1 data={data} setData={setData} />,
    ...(data.hasPatient === "yes"
      ? [<Step2 data={data} setData={setData} />]
      : []),
    <Step3 data={data} setData={setData} />,
    <Step4 data={data} setData={setData} />,
  ];

  const next = () => setStep((prev) => prev + 1);
  const prev = () => setStep((prev) => prev - 1);

  const handleSubmit = () => {
    console.log("Dados enviados:", data);

    navigate("/sucesso");
  };

  return (
    <Container>
      <Header>
        <Logo src={LogoImg} alt="Notifica Saúde" onClick={() => navigate("/")} />
        <HeaderTitle>Cidadão</HeaderTitle>
      </Header>


      <Content>
        <AccessTitle>REGISTRO DE INCIDENTE</AccessTitle>
        <Subtitle style={{ marginBottom: 20, maxWidth: "75%" }}>Formulário para notificação de incidentes de segurança do paciente</Subtitle>

        <Card>
          <StepIndicator
            totalSteps={steps.length}
            currentStep={step}
          />
          {steps[step]}

          <CardFooter>
            {step > 0 && (
              <Button onClick={prev} $secondary>
                Anterior
              </Button>
            )}

            <Button
              onClick={
                step === steps.length - 1 ? handleSubmit : next
              }
              $last={step === steps.length - 1}
            >
              {step === steps.length - 1
                ? "Enviar notificação"
                : "Próximo"}
            </Button>
          </CardFooter>
        </Card>
      </Content>

      <Footer />
    </Container>
  );
};

export default IncidentFormView;