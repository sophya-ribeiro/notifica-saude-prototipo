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
  TopBar,
  SearchWrapper,
  SearchIcon,
  SearchInput,
  CardContainer,
  IncidentCard,
  IncidentHeader,
  IncidentId,
  IncidentDate,
  IncidentInfo,
  ToggleButton,
  CardsContainer,
  IncidentRight,
  IncidentLeft,
  IncidentDateContainer,
  CalendarIcon,
  MenuItemActive,
  FilterWrapper,
  FilterText,
  ClassificationTag,
  PaginationWrapper,
  PaginationButton,
  Ellipsis,
  PageButton,
  PagesWrapper
} from "./styles";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import CubeIcon from "../../assets/cube.svg?react";
import FireIcon from "../../assets/fire.svg?react";
import AirplaneIcon from "../../assets/airplane.svg?react";
import DoneIcon from "../../assets/done.svg?react";
import SearchImg from "../../assets/search.svg";
import Calendar from "../../assets/calendar.svg";
import ExitIcon from "../../assets/arrow-exit.svg";
import MenuIcon from "../../assets/menu-hamburguer.svg?react";
import ChevronLeftIcon from "../../assets/chevron-left.svg?react";
import ChevronRightIcon from "../../assets/chevron-right.svg?react";
import DropdownSelect from "../../components/DropdownSelect";

const ProfessionalHome = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [order, setOrder] = useState("recent");

  const totalPages = 10; // mock
  const [page, setPage] = useState(1);

  const maxVisible = 3;

  const startPage = Math.max(1, page - 1);
  const endPage = Math.min(totalPages, startPage + maxVisible - 1);

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <Container>
      {/* SIDEBAR */}
      <Sidebar $collapsed={collapsed}>
        <div>
          <ToggleButton $collapsed={collapsed} onClick={() => setCollapsed(!collapsed)}>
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
            <MenuItemActive $collapsed={collapsed}>
              <CubeIcon width={18} />
              {!collapsed && "Todos incidentes"}
            </MenuItemActive>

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
          <img src={ExitIcon} alt="logout" />
          {!collapsed && "Sair da conta"}
        </LogoutButton>
      </Sidebar>

      {/* CONTEÚDO */}
      <MainContent>
        <TopBar>
          <SearchWrapper>
            <SearchIcon src={SearchImg} />
            <SearchInput placeholder="Buscar por ID, setor, responsável ou Grau de dano" />
          </SearchWrapper>

          <FilterWrapper>
            <FilterText>Ordenar por: </FilterText>
            <DropdownSelect
              label=""
              value={order}
              onChange={setOrder}
              minWidth={160}
              options={[
                { label: "Mais recentes", value: "recent" },
                { label: "Mais antigos", value: "old" },
              ]}
            />
          </FilterWrapper>

        </TopBar>

        <CardsContainer>

          <CardContainer>
            <IncidentCard level="Sem grau" onClick={() => navigate("/incidentDetails")}>
              <IncidentHeader>
                <IncidentId>#22030</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">20/03/2025</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Novo</p>
                  <p>
                    <strong>Descrição:</strong> Paciente escorregou no corredor durante a limpeza do piso. O aviso de piso molhado estava posicionado, porém o paciente não visualizou a sinalização.
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Carla Mendes</p>
                  </div>

                  <div>
                    <p>
                      <strong>Grau de dano:</strong>{" "}
                      <ClassificationTag level="Sem grau">Sem classificação</ClassificationTag>
                    </p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard level="Leve" onClick={() => navigate("/incidentDetailsClassificado")}>
              <IncidentHeader>
                <IncidentId>#22031</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">12/03/2025</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Classificado</p>
                  <p>
                    <strong>Descrição:</strong> Paciente admitido com pulseira de identificação gerada incorretamente pelo sistema. A equipe de enfermagem identificou a divergência antes de qualquer procedimento.
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Ercilene Ribeiro</p>
                  </div>

                  <div>
                    <p>
                      <strong>Grau de dano:</strong>{" "}
                      <ClassificationTag level="Leve">Leve</ClassificationTag>
                    </p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard level="Sem dano">
              <IncidentHeader>
                <IncidentId>#22032</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">24/03/2026</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Resolvido</p>
                  <p>
                    <strong>Descrição:</strong> Problema de sincronização entre módulos do sistema que ocasionava duplicidade de registros em agendamentos de consultas.
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Fernanda Lima</p>
                  </div>

                  <div>
                    <p>
                      <strong>Grau de dano:</strong>{" "}
                      <ClassificationTag level="Sem dano">Sem dano</ClassificationTag>
                    </p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard level="Grave">
              <IncidentHeader>
                <IncidentId>#22033</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">25/03/2026</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Novo</p>
                  <p>
                    <strong>Descrição:</strong> Equipamento médico apresentando falhas de calibração durante procedimentos, impactando a confiabilidade dos resultados obtidos.
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Diego Martins</p>
                  </div>

                  <div>
                    <p>
                      <strong>Grau de dano:</strong>{" "}
                      <ClassificationTag level="Grave">Grave</ClassificationTag>
                    </p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard level="Catastrófico">
              <IncidentHeader>
                <IncidentId>#22034</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">27/03/2026</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Em análise</p>
                  <p>
                    <strong>Descrição:</strong> Tentativas de acesso não autorizado a informações sensíveis de pacientes, indicando possível falha nos controles de segurança do sistema.
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Juliana Rocha</p>
                  </div>

                  <div>
                    <p>
                      <strong>Grau de dano:</strong>{" "}
                      <ClassificationTag level="Catastrófico">Catastrófico</ClassificationTag>
                    </p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>
          </CardContainer>
        </CardsContainer>

        <PaginationWrapper>
          <PaginationButton
            direction="left"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            <span
              style={{
                display: "flex",
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <ChevronLeftIcon width={13} strokeWidth={5} />
            </span>
            <span>Anterior</span>
          </PaginationButton>

          <PagesWrapper>
            {startPage > 1 && (
              <>
                <PageButton onClick={() => setPage(1)}>1</PageButton>
                {startPage > 2 && <Ellipsis>...</Ellipsis>}
              </>
            )}

            {pages.map((item) => (
              <PageButton
                key={item}
                selected={page === item}
                onClick={() => setPage(item)}
              >
                {item}
              </PageButton>
            ))}

            {endPage < totalPages && (
              <>
                {endPage < totalPages - 1 && <Ellipsis>...</Ellipsis>}
                <PageButton onClick={() => setPage(totalPages)}>
                  {totalPages}
                </PageButton>
              </>
            )}
          </PagesWrapper>

          <PaginationButton
            direction="right"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            <span>Próxima</span>
            <span
              style={{
                display: "flex",
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <ChevronRightIcon width={13} strokeWidth={5} />
            </span>
          </PaginationButton>
        </PaginationWrapper>
      </MainContent>
    </Container>
  );
};

export default ProfessionalHome;