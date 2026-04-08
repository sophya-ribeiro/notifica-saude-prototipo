import {
  Container,
  Header,
  Logo,
  Content,
  LoginCard,
  LeftSection,
  RightSection,
  Title,
  Subtitle,
  Input,
  Button,
  LinkText,
  Line,
} from "./styles";
import LogoImg from "../../assets/logo.png";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";

const LoginView = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Header>
        <Logo src={LogoImg} alt="Notifica Saúde" onClick={() => navigate("/")} />
      </Header>

      <Content>
        <LoginCard>
          {/* LADO ESQUERDO */}
          <LeftSection>
            {/* <Logo src={LogoBlueImg} alt="Logo" style={{width: 140, height: 53}}/> */}

            <div>
              <Title>Entrar na conta</Title>

              <Line />
            </div>

            <Subtitle>
              Não tem uma conta?{" "}<br />
              <span>
                Entre em contato com o administrador da <br /> sua instituição.
              </span>
            </Subtitle>
          </LeftSection>

          {/* LADO DIREITO */}
          <RightSection>
            <label>Usuário</label>
            <Input placeholder="Digite seu email" />

            <label>Senha</label>
            <Input type="password" placeholder="Digite sua senha" />

            <LinkText>Esqueceu a senha?</LinkText>

            <Button onClick={() => navigate("/profissionalHome")}>
              Entrar na conta
            </Button>
          </RightSection>
        </LoginCard>
      </Content>

      <Footer />
    </Container>
  );
};

export default LoginView;