import { Container, Content, Title, Email, Divider, Copyright } from "./styles";

const Footer = () => {
  return (
    <Container>
      <Content>
        <div>
          <Title>
            Notifica <strong>Saúde</strong>
          </Title>
          <Email>notifica.saude@gmail.com</Email>
        </div>

        <Divider />

        <Copyright>
          © 2026 Notifica Saúde. Todos direitos reservados
        </Copyright>
      </Content>
    </Container>
  );
};

export default Footer;