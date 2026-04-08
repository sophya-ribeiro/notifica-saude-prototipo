import { useNavigate } from "react-router-dom";
import {
  Container,
  Content,
  Card,
  SuccessContent,
  Title,
  Description,
  Actions,
  Button,
} from "./styles";
import { Header, Logo } from "../Home/styles";
import LogoImg from "../../assets/logo.png";
import Footer from "../../components/Footer";
import StepIcon from "..//../assets/check.svg";

const SuccessView = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Header>
        <Logo src={LogoImg} alt="Notifica Saúde" onClick={() => navigate("/")} />
      </Header>
      <Content>
        <Card>
          <SuccessContent>
            <img src={StepIcon} alt="Step 2" style={{ width: 50, height: 50 }} />
            <Title>Notificação enviada com sucesso!</Title>

            <Description>
              Agradecemos o tempo dedicado para registrar o incidente.
              Sua contribuição é muito importante para melhorar a segurança do paciente.
            </Description>

            <Actions>
              <Button $secondary onClick={() => navigate("/")}>
                Voltar ao início
              </Button>

              <Button onClick={() => navigate("/incidente")}>
                Nova notificação
              </Button>
            </Actions>
          </SuccessContent>
        </Card>
      </Content>

      <Footer />
    </Container>
  );
};

export default SuccessView;