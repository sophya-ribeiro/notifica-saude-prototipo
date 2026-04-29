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
import { useState } from "react";

const LoginView = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(false);

  const handleLogin = () => {
    if (email === "ercilene@gmail.com" && senha === "ercilene123") {
      setErro(false);
      navigate("/profissionalHome");
    } else {
      setErro(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin();
  };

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
            <Input
              placeholder="Digite seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
              style={erro ? { borderColor: "#e53935" } : {}}
            />

            <label>Senha</label>
            <Input
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              onKeyDown={handleKeyDown}
              style={erro ? { borderColor: "#e53935" } : {}}
            />

            {erro && (
              <p style={{ color: "#e53935", fontSize: 12, margin: "4px 0 0" }}>
                Usuário ou senha inválidos.
              </p>
            )}
            <LinkText>Esqueceu a senha?</LinkText>

            <Button onClick={handleLogin}>Entrar na conta</Button>
          </RightSection>
        </LoginCard>
      </Content>

      <Footer />
    </Container>
  );
};

export default LoginView;