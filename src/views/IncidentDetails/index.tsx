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
import { ClassificationHeader, ClassificationValue, EditButton, InfoGrid, InfoItem } from "../IncidentDetailsClassificado/styles";
import IncidentEditInfoModal from "./incidenteEditInfoModal";

const IncidentDetails = () => {
  const navigate = useNavigate();

  type SectionKey = "info" | "classification" | "analysis" | "history";
  const [openEditInfoModal, setOpenEditInfoModal] = useState(false);
  const [setor, setSetor] = useState("Maternidade");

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
                <UserEmail>ercilene@gmail.com</UserEmail>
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

      <MainContent>
        <DetailsCard>

          <DetailsHeader>
            <IncidentId>#22030</IncidentId>
            <Row style={{ gap: 20 }}>
              <Row>
                <Label style={{ fontWeight: 500, fontSize: 12.5 }}>Grau de dano:</Label>
                <Badge style={{ color: "#757575", fontWeight: 500, fontSize: 12 }}>Sem</Badge>
              </Row>
              <Row>
                <Label style={{ fontWeight: 500, fontSize: 12.5 }}>Criado em:</Label>
                <Badge style={{ fontWeight: 500, fontSize: 12.5 }}>20/03/2025</Badge>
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

          <Section>
            <SectionHeader onClick={() => toggleSection("info")}>
              Informações gerais
              <CollapseIcon open={openSections.info} />
            </SectionHeader>

            {openSections.info && (
              <SectionContent style={{ gap: 0 }}>
                <Row style={{ justifyContent: "space-between", marginTop: -10, alignItems: "center" }}>
                  <Value style={{ color: "#999" }}>
                    Última modificação registrada em: 20/03/2025 - 09:14:32
                  </Value>

                  <EditButton onClick={() => setOpenEditInfoModal(true)}>
                    <EditIcon width={15} stroke="484848" />
                    Editar
                  </EditButton>
                </Row>

                <InfoGrid>
                  <InfoItem $full>
                    <ClassificationHeader>Descrição</ClassificationHeader>
                    <ClassificationValue>
                      Paciente escorregou no corredor durante a limpeza do piso. O aviso de piso molhado estava posicionado, porém o paciente não visualizou a sinalização e acabou caindo. Não houve lesões aparentes, mas o paciente relatou dor leve no quadril direito.
                    </ClassificationValue>
                  </InfoItem>
                </InfoGrid>

                <InfoGrid>
                  <InfoItem>
                    <ClassificationHeader>Data do incidente</ClassificationHeader>
                    <ClassificationValue>20/03/2025</ClassificationValue>
                  </InfoItem>

                  <InfoItem>
                    <ClassificationHeader>Turno</ClassificationHeader>
                    <ClassificationValue>Manhã (07h-13h)</ClassificationValue>
                  </InfoItem>
                </InfoGrid>

                <InfoGrid>
                  <InfoItem>
                    <ClassificationHeader>Instituição</ClassificationHeader>
                    <ClassificationValue>Santa Casa Campo Grande</ClassificationValue>
                  </InfoItem>

                  <InfoItem>
                    <ClassificationHeader>Setor</ClassificationHeader>
                    <ClassificationValue>{setor}</ClassificationValue>
                  </InfoItem>
                </InfoGrid>

                <InfoGrid>
                  <InfoItem>
                    <ClassificationHeader>Idade do paciente</ClassificationHeader>
                    <ClassificationValue>60 anos ou mais</ClassificationValue>
                  </InfoItem>

                  <InfoItem>
                    <ClassificationHeader>Sexo</ClassificationHeader>
                    <ClassificationValue>Masculino</ClassificationValue>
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
                <Value>Esse incidente ainda está pendente de classificação.</Value>

                <Button onClick={() => setOpenModal(true)}>
                  <EditIcon width={15} />
                  Classificar incidente
                </Button>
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
                <Value>Não é possível registrar análises em um incidente sem classificação.</Value>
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
                  20/03/2025 - 08:52:11 <HistoricoSpan>Notificante</HistoricoSpan> criou a notificação.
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

      <IncidentEditInfoModal
  open={openEditInfoModal}
  onClose={() => setOpenEditInfoModal(false)}
  onSave={(novoSetor) => setSetor(novoSetor)}
/>
    </Container>
  );
};

export default IncidentDetails;