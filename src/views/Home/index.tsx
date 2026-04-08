import { Container, Header, Logo, Content, Title, Text, AccessSection, CardsContainer, Card, AccessTitle, Subtitle, CardTitle, CardSubtitle } from "./styles";
import LogoImg from "../../assets/logo.png";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";

const HomeViewOlder = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Header>
        <Logo src={LogoImg} alt="Notifica Saúde" onClick={() => navigate("/")} />
      </Header>

      <Content>
        <Title>Sobre</Title>

        <Text>
          O Notifica Saúde é um sistema destinado ao registro de incidentes e eventos adversos
          relacionados à assistência à saúde e ao uso de tecnologias como medicamentos e produtos
          médico-hospitalares.
        </Text>

        <Text>
          Você pode contribuir informando situações que causaram ou poderiam causar danos à saúde,
          ajudando a melhorar a qualidade e a segurança dos serviços de saúde no país.
        </Text>

        <AccessSection>
          <AccessTitle>SELECIONE SUA FORMA DE ACESSO</AccessTitle>
          <Subtitle>O que gostaria de fazer?</Subtitle>

          <CardsContainer>
            <Card
              $variant="citizen"
              onClick={() => navigate("/incidente")}
            >
              <CardTitle>Registrar incidente</CardTitle>
              <CardSubtitle>Não é necessário login. Leva menos de 3 minutos.</CardSubtitle>
            </Card>
            <Card $variant="professional" onClick={() => navigate("/login")}>
              <CardTitle>Acessar área profissional</CardTitle>
              <CardSubtitle>Para gerenciar notificações e relatórios</CardSubtitle>
            </Card>
          </CardsContainer>
        </AccessSection>
      </Content>

      <Footer />
    </Container>
  );
};

export default HomeViewOlder;