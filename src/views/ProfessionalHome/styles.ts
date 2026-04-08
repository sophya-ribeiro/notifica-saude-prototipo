import styled from "styled-components";

/* CONTAINER GERAL */
export const Container = styled.div`
  display: flex;
  height: 100vh;
  background-color: #f4f4f4;
`;

/* SIDEBAR */
export const Sidebar = styled.div<{ $collapsed: boolean }>`
  width: ${({ $collapsed }) => ($collapsed ? "80px" : "260px")};
  height: 100%;
  transition: all 0.3s ease;
  background: #ffffff;
  border-right: 1px solid #e5e5e5;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px 12px;

  overflow: hidden; /* evita scroll na sidebar */
`;

/* BOTÃO TOGGLE */
export const ToggleButton = styled.button`
  background: transparent;
  border: none;
  font-size: 18px;
  cursor: pointer;
  margin-bottom: 20px;
  color: #222;
`;

/* PERFIL */
export const ProfileSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

export const Avatar = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #2f4fff;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  font-family: "Inter", sans-serif;
`;

export const UserName = styled.h3`
  margin: 0;
  font-size: 14px;
  color: #222;
  font-weight: 700;
  font-family: "Raleway", sans-serif;
  text-align: center;
`;

export const UserEmail = styled.p`
  font-size: 11px;
  color: #555;
  padding: 4px 10px;
  background: #f0f0f0;
  border-radius: 6px;
  font-family: "Inter", sans-serif;
`;

/* MENU */
export const Menu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 30px;
`;

export const MenuItem = styled.button`
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  color: #222;
  transition: all 0.2s;

  &:hover {
    background: #eef1ff;
    color: #2f4fff;
  }
`;

export const MenuItemActive = styled.button`
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: #eef1ff;
  color: #2f4fff;
  cursor: default;
  text-align: left;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  transition: all 0.2s;
`;

/* LOGOUT */
export const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: "Inter", sans-serif;
  font-size: 13px;

  img {
    width: 16px;
  }

  &:hover {
    background: #ffecec;
    color: #c62828;
  }
`;

/* MAIN */
export const MainContent = styled.div`
  flex: 1;
  padding: 30px 40px;
  height: 100vh;
  overflow-y: auto; /* 🔥 scroll só aqui */
`;

/* TOPBAR */
export const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

/* SEARCH */
export const SearchWrapper = styled.div`
  position: relative;
  width: 60%;
`;

export const SearchIcon = styled.img`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  opacity: 0.6;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px 12px 12px 38px;
  border-radius: 10px;
  border: 1.5px solid #ddd;
  font-family: "Inter", sans-serif;
  font-size: 13px;

  &:focus {
    outline: none;
    border-color: #2f4fff;
    box-shadow: 0 0 0 2px rgba(47, 79, 255, 0.1);
  }
`;

/* CARDS */
export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  cursor: pointer;
`;

/* CARD */
export const IncidentCard = styled.div`
  background: #ffffff;
  border-radius: 14px;
  padding: 18px 20px;
  border: 1px solid #eee;
  transition: 0.2s;

  &:hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
    transform: translateY(-2px);
  }
`;

export const CardsContainer = styled.div`
  gap: 1rem;
  display: flex;
  flex-direction: column;
`;

/* HEADER CARD */
export const IncidentHeader = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
`;

/* ID */
export const IncidentId = styled.span`
  font-size: 13px;
  font-family: "Inter", sans-serif;
  background: #fff1e4;
  color: #FF7A00;
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 600;
`;

/* DATA */
export const IncidentDate = styled.span`
  font-size: 13px;
  font-family: "Inter", sans-serif;
`;

export const IncidentInfo = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  margin-top: 10px;

  p {
    font-family: "Inter", sans-serif;
    color: #222;
    font-size: 13px;
    line-height: 1.4;
  }

  strong {
    font-family: "Inter", sans-serif;
    color: #222;
    font-size: 13px;
    line-height: 1.4;
  }
`;

/* Coluna esquerda (conteúdo principal) */
export const IncidentLeft = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

/* Coluna direita (fixa) */
export const IncidentRight = styled.div`
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const IncidentDateContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 6px;
  background: #f0f0f0;
  color: #555;
  padding: 4px 10px;
  border-radius: 6px;
`;

export const CalendarIcon = styled.img`
  width: 14px;
  opacity: 0.6;
`;