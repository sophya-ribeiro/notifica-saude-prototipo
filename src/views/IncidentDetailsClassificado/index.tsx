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
  IncidentId,
  HistoricoSpan,
  ClassificationItem,
  ClassificationContainer,
  ClassificationHeader,
  ClassificationValue,
  InfoItem,
  InfoGrid,
  EditButton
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

  const classificationData = {
    classification: "Evento adverso",
    damage: "Leve",
    type: "Falha na identificação",
    involves: "Paciente",
    observation:
      "Paciente admitido na ala de clínica médica com pulseira de identificação gerada incorretamente pelo sistema. A equipe de enfermagem identificou a divergência antes de qualquer procedimento, evitando dano direto ao paciente.",
    date: "13/03/2025 - 13:45:42",
  };

  const isClassified = true;

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <Container>
      <Sidebar $collapsed={collapsed}>
        <div>
          <ToggleButton onClick={() => setCollapsed(!collapsed)} $collapsed={collapsed}>
            <MenuIcon width={30} />
          </ToggleButton>

          <ProfileSection>
            <Avatar $collapsed={collapsed}>ER</Avatar>

            {!collapsed && (
              <>
                <UserName>Ercilene Ribeiro</UserName>
                <UserEmail>ercilene@gmail.com</UserEmail></>
            )}
          </ProfileSection>

          <Menu>
            <MenuItem $collapsed={collapsed} onClick={() => navigate("/profissionalHome")}>
              <CubeIcon width={18} />
              {!collapsed && "Todos incidentes"}
            </MenuItem>

            <MenuItem $collapsed={collapsed}>
              <FireIcon width={18} />
              {!collapsed && "Novos incidentes"}
            </MenuItem>

            <MenuItem $collapsed={collapsed}>
              <AirplaneIcon width={18} />
              {!collapsed && "Encaminhados"}
            </MenuItem>

            <MenuItem $collapsed={collapsed}>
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

      <MainContent>
        <DetailsCard>
          <DetailsHeader>
            <IncidentId>#22031</IncidentId>

            <Row style={{ gap: 20 }}>
              <Row>
                <Label>Grau de dano:</Label>
                <Badge style={{ color: "#b38f00", background: "#fff8d6" }}>{isClassified ? classificationData.damage : "Sem"}</Badge>
              </Row>

              <Row>
                <Label>Criado em:</Label>
                <Badge>12/03/2025</Badge>
              </Row>

              <Row>
                <Label>Status:</Label>
                <DropdownSelect
                  label=""
                  value={isClassified ? "classificacao" : "novo"}
                  height={30}
                  onChange={() => { }}
                  options={[
                    { label: "Novo", value: "novo" },
                    { label: "Classificado", value: "classificacao" },
                  ]}
                  minWidth={140}
                />
              </Row>
            </Row>
          </DetailsHeader>

          <Section>
            <SectionHeader onClick={() => toggleSection("info")}>
              Informações gerais
              <CollapseIcon open={openSections.info} />
            </SectionHeader>

            {openSections.info && (
              <SectionContent style={{ gap: 0 }}>
                <Row style={{ justifyContent: "space-between", marginTop: -10, alignItems: "center" }}>
                  <Value style={{ color: "#999" }}>
                    Última modificação registrada em: 13/03/2025 - 13:40:47
                  </Value>

                  <EditButton>
                    <EditIcon width={15} stroke="484848" />
                    Editar
                  </EditButton>
                </Row>

                <InfoGrid>
                  <InfoItem $full>
                    <ClassificationHeader>Descrição</ClassificationHeader>
                    <ClassificationValue>
                       Paciente admitido com pulseira de identificação gerada incorretamente pelo sistema. A equipe de enfermagem identificou a divergência antes de qualquer procedimento, evitando dano direto ao paciente
                     </ClassificationValue>
                  </InfoItem>
                </InfoGrid>

                <InfoGrid>
                  <InfoItem>
                    <ClassificationHeader>Data do incidente</ClassificationHeader>
                    <ClassificationValue>12/03/2025</ClassificationValue>
                  </InfoItem>

                  <InfoItem>
                    <ClassificationHeader>Turno</ClassificationHeader>
                    <ClassificationValue>Matutino</ClassificationValue>
                  </InfoItem>
                </InfoGrid>

                <InfoGrid>
                  <InfoItem>
                    <ClassificationHeader>Instituição</ClassificationHeader>
                    <ClassificationValue>Santa Casa Campo Grande</ClassificationValue>
                  </InfoItem>

                  <InfoItem>
                    <ClassificationHeader>Setor</ClassificationHeader>
                    <ClassificationValue>Maternidade II</ClassificationValue>
                  </InfoItem>
                </InfoGrid>

                <InfoGrid>
                  <InfoItem>
                    <ClassificationHeader>Faixa etária</ClassificationHeader>
                    <ClassificationValue>2 a 12 anos</ClassificationValue>
                  </InfoItem>

                  <InfoItem>
                    <ClassificationHeader>Sexo</ClassificationHeader>
                    <ClassificationValue>Feminino</ClassificationValue>
                  </InfoItem>
                </InfoGrid>

              </SectionContent>
            )}
          </Section>

          <Section>
            <SectionHeader onClick={() => toggleSection("classification")}>
              Classificação
              <CollapseIcon open={openSections.classification} />
            </SectionHeader>

            {openSections.classification && (
              <SectionContent>

                {!isClassified ? (
                  <>
                    <Value>Esse incidente ainda está pendente de classificação.</Value>

                    <Button onClick={() => setOpenModal(true)}>
                      <EditIcon width={15} />
                      Classificar incidente
                    </Button>
                  </>
                ) : (
                  <>
                    <Row style={{ justifyContent: "space-between", marginTop: -10, alignItems: "center" }}>
                      <Value style={{ color: "#999" }}>
                        Última classificação registrada em: {classificationData.date}
                      </Value>

                      <EditButton onClick={() => setOpenModal(true)}>
                        <EditIcon width={15} />
                        Editar
                      </EditButton>
                    </Row>

                    <ClassificationContainer>
                      <ClassificationItem>
                        <ClassificationHeader>Classificação</ClassificationHeader>
                        <ClassificationValue>{classificationData.classification}</ClassificationValue>
                      </ClassificationItem>

                      <ClassificationItem>
                        <ClassificationHeader>Grau do dano</ClassificationHeader>
                        <ClassificationValue>{classificationData.damage}</ClassificationValue>
                      </ClassificationItem>

                      <ClassificationItem>
                        <ClassificationHeader>Tipo de incidente</ClassificationHeader>
                        <ClassificationValue>{classificationData.type}</ClassificationValue>
                      </ClassificationItem>

                      <ClassificationItem>
                        <ClassificationHeader>Envolve</ClassificationHeader>
                        <ClassificationValue>{classificationData.involves}</ClassificationValue>
                      </ClassificationItem>

                      <ClassificationItem style={{ gridColumn: "span 2" }}>
                        <ClassificationHeader>Observações do NSP</ClassificationHeader>
                        <ClassificationValue>{classificationData.observation}</ClassificationValue>
                      </ClassificationItem>
                    </ClassificationContainer>
                  </>
                )}
              </SectionContent>
            )}
          </Section>

          <Section>
            <SectionHeader onClick={() => toggleSection("analysis")}>
              Análise
              <CollapseIcon open={openSections.analysis} />
            </SectionHeader>

            {openSections.analysis && (
              <SectionContent>
                <Value>Esse incidente ainda está pendente de análise.</Value>

                <Button onClick={() => setOpenModal(true)}>
                  <EditIcon width={15} />
                  Registrar análise
                </Button>
              </SectionContent>
            )}
          </Section>

          <Section>
            <SectionHeader onClick={() => toggleSection("history")}>
              Histórico de modificações
              <CollapseIcon open={openSections.history} />
            </SectionHeader>

            {openSections.history && (
              <SectionContent>
                <Value>
                  12/03/2025 - 13:45:08 <HistoricoSpan>Notificante</HistoricoSpan> criou a notificação.
                </Value>

                <Value>
                  12/03/2025 - 14:02:14 <HistoricoSpan>Glória Pires</HistoricoSpan> alterou o status da notificação.
                </Value>

                <Value>
                  13/03/2025 - 13:45:42 <HistoricoSpan>Glória Pires</HistoricoSpan> registrou classificação na notificação.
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