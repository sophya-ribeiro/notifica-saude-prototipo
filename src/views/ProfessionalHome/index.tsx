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
  MenuItemActive
} from "./styles";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

import SearchImg from "../../assets/search.svg";
import Calendar from "../../assets/calendar.svg";
import ExitIcon from "../../assets/arrow-exit.svg";
import MenuIcon from "../../assets/menu-hamburguer.svg?react";
import DropdownSelect from "../../components/DropdownSelect";

const ProfessionalHome = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [order, setOrder] = useState("recent");

  return (
    <Container>
      {/* SIDEBAR */}
      <Sidebar $collapsed={collapsed}>
        <div>
          <ToggleButton onClick={() => setCollapsed(!collapsed)}>
            <MenuIcon  width={30}/>
          </ToggleButton>

          <ProfileSection>
            <Avatar>AP</Avatar>

            {!collapsed && (
              <>
                <UserName>Ana Paula Souza</UserName>
                <UserEmail>anapaula.souza@email.com</UserEmail>
              </>
            )}
          </ProfileSection>

          <Menu>
            <MenuItemActive>
              {!collapsed && "Todos incidentes"}
            </MenuItemActive>

            <MenuItem onClick={() => navigate("/incidentes/novos")}>
              {!collapsed && "Novos incidentes"}
            </MenuItem>

            <MenuItem onClick={() => navigate("/incidentes/encaminhados")}>
              {!collapsed && "Encaminhados"}
            </MenuItem>

            <MenuItem onClick={() => navigate("/incidentes/resolvidos")}>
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
            <SearchInput placeholder="Buscar por ID, setor, responsável ou classificação" />
          </SearchWrapper>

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
        </TopBar>

        <CardsContainer>
          <CardContainer>
            <IncidentCard>
              <IncidentHeader>
                <IncidentId>#22026</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">12/03/2026</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Novo</p>
                  <p>
                    <strong>Descrição:</strong> Uso indevido dos enfermeiros da sala de exames para tratamento de pacientes que aguardam atendimento. Ontem, e alguns dias ja vem ocorrendo momentos de encontrar...
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Ana Lopez</p>
                  </div>

                  <div>
                    <p><strong>Classificação:</strong> Grave</p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>
          </CardContainer>

          <CardContainer>

            <IncidentCard>
              <IncidentHeader>
                <IncidentId>#22030</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">20/03/2026</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Em análise</p>
                  <p>
                    <strong>Descrição:</strong> Atrasos recorrentes na triagem de pacientes durante períodos de alta demanda, gerando filas e insatisfação geral no atendimento.
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Carla Mendes</p>
                  </div>

                  <div>
                    <p><strong>Classificação:</strong> Moderado</p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard>
              <IncidentHeader>
                <IncidentId>#22031</IncidentId>
                <IncidentDateContainer>
                  <CalendarIcon src={Calendar} />
                  <IncidentDate title="Data de recebimento da notificação">22/03/2026</IncidentDate>
                </IncidentDateContainer>
              </IncidentHeader>

              <IncidentInfo>
                <IncidentLeft>
                  <p><strong>Status:</strong> Novo</p>
                  <p>
                    <strong>Descrição:</strong> Falhas intermitentes no sistema de registro eletrônico impedindo a atualização correta dos dados dos pacientes em atendimento.
                  </p>
                </IncidentLeft>

                <IncidentRight>
                  <div>
                    <p><strong>Responsável:</strong> Roberto Alves</p>
                  </div>

                  <div>
                    <p><strong>Classificação:</strong> Grave</p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard>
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
                    <p><strong>Classificação:</strong> Moderado</p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard>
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
                    <p><strong>Classificação:</strong> Grave</p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

            <IncidentCard>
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
                    <p><strong>Classificação:</strong> Crítico</p>
                  </div>
                </IncidentRight>
              </IncidentInfo>
            </IncidentCard>

          </CardContainer>

        </CardsContainer>
      </MainContent>
    </Container>
  );
};

export default ProfessionalHome;