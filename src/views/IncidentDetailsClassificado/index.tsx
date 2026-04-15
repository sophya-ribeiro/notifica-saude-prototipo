import {
  Container,
  Sidebar,
  ProfileSection,
  Avatar,
  UserName,
  UserEmail,
  Menu,
  MenuItem,
  LogoutButton,
  MainContent,
  ToggleButton
} from "../ProfessionalHome/styles";

import {
  DetailsCard,
  DetailsHeader,
  Section,
  SectionHeader,
  SectionContent,
  Row,
  Label,
  Value,
  Badge,
  CollapseIcon,
  Button,
  HistoricoSpan,
  IncidentId,
  DescriptionText,
  SectionInfo,
  Line,
  TitleLabel,
} from "./styles";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import CubeIcon from "../../assets/cube.svg?react";
import FireIcon from "../../assets/fire.svg?react";
import AirplaneIcon from "../../assets/airplane.svg?react";
import DoneIcon from "../../assets/done.svg?react";
import ExitIcon from "../../assets/arrow-exit.svg";
import MenuIcon from "../../assets/menu-hamburguer.svg?react";
import EditIcon from "../../assets/edit.svg?react";
import DropdownSelect from "../../components/DropdownSelect";
import IncidentClassificationModal from "./incidentClassificationModal";

const IncidentDetailsClassificado = () => {
  const navigate = useNavigate();

  type SectionKey = "info" | "classification" | "analysis" | "history";

  const [collapsed, setCollapsed] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [openSections, setOpenSections] = useState({
    info: true,
    classification: true,
    analysis: false,
    history: true,
  });

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <Container>
      {/* SIDEBAR */}
      <Sidebar $collapsed={collapsed}>
        <div>
          <ToggleButton onClick={() => setCollapsed(!collapsed)} $collapsed={collapsed}>
            <MenuIcon width={30} />
          </ToggleButton>

          <ProfileSection>
            <Avatar $collapsed={collapsed}>AP</Avatar>

            {!collapsed && (
              <>
                <UserName>Ana Paula Souza</UserName>
                <UserEmail>anapaula.souza@email.com</UserEmail>
              </>
            )}
          </ProfileSection>

          <Menu>
            <MenuItem $collapsed={collapsed} onClick={() => navigate("/profissionalHome")}>
              <CubeIcon width={18} />
              {!collapsed && "Todos incidentes"}
            </MenuItem>

            <MenuItem $collapsed={collapsed} onClick={() => navigate("/profissionalHome")}>
              <FireIcon width={18} />
              {!collapsed && "Novos incidentes"}
            </MenuItem>

            <MenuItem $collapsed={collapsed} onClick={() => navigate("/profissionalHome")}>
              <AirplaneIcon width={18} />
              {!collapsed && "Encaminhados"}
            </MenuItem>

            <MenuItem $collapsed={collapsed} onClick={() => navigate("/profissionalHome")}>
              <DoneIcon width={18} />
              {!collapsed && "Resolvidos"}
            </MenuItem>
          </Menu>
        </div>

        <LogoutButton onClick={() => navigate("/login")}>
          <img src={ExitIcon} />
          {!collapsed && "Sair da conta"}
        </LogoutButton>
      </Sidebar>

      {/* MAIN */}
      <MainContent>
        <DetailsCard>

          {/* HEADER */}
          <DetailsHeader>
            <IncidentId>#22031</IncidentId>
            <Row style={{ gap: 20 }}>
              <Row>
                <Label style={{ fontWeight: 500, fontSize: 12.5 }}>Grau de dano:</Label>
                <Badge style={{ color: "#b38f00", background: "#fff8d6", fontWeight: 500, fontSize: 12 }}>Leve</Badge>
              </Row>
              <Row>
                <Label style={{ fontWeight: 500, fontSize: 12.5 }}>Criado em:</Label>
                <Badge style={{ fontWeight: 500, fontSize: 12.5 }}>12/03/2025</Badge>
              </Row>

              <Row>
                <Label style={{ fontWeight: 500, fontSize: 12.5 }}>Data de vencimento:</Label>
                <Badge>-</Badge>
              </Row>

              <Row>
                <Label style={{ fontWeight: 500, fontSize: 12.5 }}>Status:</Label>
                <DropdownSelect
                  label=""
                  value="novo"
                  height={30}
                  onChange={() => {}}
                  options={[
                    { label: "Novo", value: "novo" },
                    { label: "Classificado", value: "classificacao" },
                    { label: "Encaminhado", value: "encaminhado" },
                    { label: "Em análise", value: "analise" },
                    { label: "Executando plano", value: "plano" },
                    { label: "Arquivado", value: "arquivado" },
                  ]}
                  minWidth={140}
                />
              </Row>
            </Row>
          </DetailsHeader>

          {/* INFO */}
          <Section>
            <SectionHeader onClick={() => toggleSection("info")}>
              Informações gerais
              <CollapseIcon open={openSections.info} />
            </SectionHeader>

            {openSections.info && (
              <SectionContent>
                <SectionInfo>
                  <TitleLabel>Descrição</TitleLabel>
                  <DescriptionText>
                    Uso indevido da sala de exames para atendimento de pacientes que aguardam triagem, sem o devido agendamento ou indicação clínica específica. Foi observado que, em períodos de alta demanda, profissionais têm direcionado pacientes para esse ambiente com o objetivo de agilizar o fluxo de atendimento.
                  </DescriptionText>
                </SectionInfo>

                <SectionInfo>
                  <Row style={{ marginTop: 5, gap: 40, justifyContent: "flex-start" }}>
                    <Row>
                      <Label>Data do incidente:</Label>
                      <DropdownSelect
                        label=""
                        value="12"
                        height={30}
                        onChange={() => { }}
                        options={[{ label: "12/03/2025", value: "12" }]}
                        minWidth={100}
                      />
                    </Row>

                    <Row>
                      <Label>Turno:</Label>
                      <DropdownSelect
                        label=""
                        value="matutino"
                        height={30}
                        onChange={() => { }}
                        options={[{ label: "Matutino", value: "matutino" }]}
                        minWidth={100}
                      />
                    </Row>
                  </Row>

                </SectionInfo>

                <Line />

                <SectionInfo>
                  <TitleLabel>Local do incidente</TitleLabel>
                  <Row style={{ marginTop: 10, gap: 40, justifyContent: "flex-start" }}>
                    <Row>
                      <Label>Instituição:</Label>
                      <DropdownSelect
                        label=""
                        value="santa"
                        height={30}
                        onChange={() => { }}
                        options={[{ label: "Santa Casa Campo Grande", value: "santa" }]}
                        minWidth={100}
                      />
                    </Row>

                    <Row>
                      <Label>Setor:</Label>
                      <DropdownSelect
                        label=""
                        value="maternidade"
                        height={30}
                        onChange={() => { }}
                        options={[{ label: "Maternidade II", value: "maternidade" }]}
                        minWidth={100}
                      />
                    </Row>
                  </Row>
                </SectionInfo>

                <Line style={{ marginTop: 10 }} />

                <SectionInfo>
                  <TitleLabel>Identificação do paciente</TitleLabel>
                  <Row style={{ marginTop: 10, gap: 40, justifyContent: "flex-start" }}>
                    <Row>
                      <Label>Faixa etária:</Label>
                      <DropdownSelect
                        label=""
                        value="recem"
                        height={30}
                        onChange={() => { }}
                        options={[{ label: "Recém-nascido", value: "recem" }]}
                        minWidth={100}
                      />
                    </Row>

                    <Row>
                      <Label>Sexo:</Label>
                      <DropdownSelect
                        label=""
                        value="feminino"
                        height={30}
                        onChange={() => { }}
                        options={[{ label: "Feminino", value: "feminino" }]}
                        minWidth={100}
                      />
                    </Row>
                  </Row>
                </SectionInfo>

              </SectionContent>
            )}
          </Section>

          {/* CLASSIFICAÇÃO */}
          <Section>
            <SectionHeader onClick={() => toggleSection("classification")}>
              Classificação
              <CollapseIcon open={openSections.classification} />
            </SectionHeader>

            {openSections.classification && (
              <SectionContent>
                <Value>Esse incidente ainda está pendente de classificação.</Value>

                <Button onClick={() => setOpenModal(true)}>
                  <EditIcon width={15} />
                  Classificar incidente
                </Button>
              </SectionContent>
            )}
          </Section>

          {/* ANÁLISE */}
          <Section>
            <SectionHeader onClick={() => toggleSection("analysis")}>
              Análise
              <CollapseIcon open={openSections.analysis} />
            </SectionHeader>

            {openSections.analysis && (
              <SectionContent>
                <Value>Não é possível registrar análises em um incidente sem classificação.</Value>
              </SectionContent>
            )}
          </Section>

          {/* HISTÓRICO */}
          <Section>
            <SectionHeader onClick={() => toggleSection("history")}>
              Histórico de modificações
              <CollapseIcon open={openSections.history} />
            </SectionHeader>

            {openSections.history && (
              <SectionContent>
                <Value>
                  12/03/2025 - 13:45:08 <HistoricoSpan>Notificante</HistoricoSpan> criou a notificação
                </Value>
                <Value>
                  12/03/2025 - 13:58:23 <HistoricoSpan>Glória Pires</HistoricoSpan> alterou o status
                </Value>
              </SectionContent>
            )}
          </Section>

        </DetailsCard>
      </MainContent>

      <IncidentClassificationModal
        open={openModal}
        onClose={() => setOpenModal(false)}
      />
    </Container>
  );
};

export default IncidentDetailsClassificado;