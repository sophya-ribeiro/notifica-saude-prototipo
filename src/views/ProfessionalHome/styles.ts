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
  background: linear-gradient(180deg, #131D53 0%, #1c37cb 100%);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px 12px;
  overflow: hidden;
`;

/* BOTÃO TOGGLE */
export const ToggleButton = styled.button<{ $collapsed: boolean }>`
  background: transparent;
  border: none;
  cursor: pointer;
  margin-bottom: 20px;
  margin-left: ${({ $collapsed }) => ($collapsed ? "12px" : "0")};
  color: #ffffff;
`;

/* PERFIL */
export const ProfileSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

export const Avatar = styled.div<{ $collapsed?: boolean }>`
  width: ${({ $collapsed }) => ($collapsed ? "55px" : "60px")};
  height: ${({ $collapsed }) => ($collapsed ? "55px" : "60px")};
  border-radius: 50%;
  background: #ffffff;
  color: #131D53;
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
  color: #ffffff;
  font-weight: 700;
  font-family: "Raleway", sans-serif;
  text-align: center;
`;

export const UserEmail = styled.p`
  font-size: 11px;
  color: #e0e4ff;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.15);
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

export const MenuItem = styled.button<{ $collapsed?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? "center" : "flex-start")};
  gap: 10px;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  color: #e0e4ff;

  svg {
    min-width: 16px;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
  }
`;

export const MenuItemActive = styled.button<{ $collapsed?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? "center" : "flex-start")};
  gap: 10px;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: #ffffff;
  color: #131D53;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 600;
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
  color: #e0e4ff;

  img {
    width: 16px;
    filter: brightness(0) invert(1);
  }

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
  }
`;

/* MAIN */
export const MainContent = styled.div`
  flex: 1;
  padding: 30px 40px;
  height: 100vh;
  overflow-y: auto;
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

export const FilterWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const FilterText = styled.span`
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 500;
  color: #555;
  text-transform: uppercase;
`;

/* CARD */
export const IncidentCard = styled.div<{ level: string }>`
  position: relative;

  background: #ffffff;
  // border-radius: 14px;
  padding: 18px 20px;
  border: 1px solid #eee;

  transition: 0.2s;

  &:hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
    transform: translateY(-2px);
  }

  /* 🔥 BARRA LATERAL ESQUERDA */
  &::after {
    content: "";
    position: absolute;
    left: 0;

    top: 50%;
    transform: translateY(-50%);

    width: 5px;
    height: 100%;

    // border-radius: 3px;

    background-color: ${({ level }) => {
      switch (level.toLowerCase()) {
        case "catastrófico":
          return "#920a0a";
        case "grave":
          return "#ff0000";
        case "moderado":
          return "#ff7a00";
        case "leve":
          return "#ffd000";
        case "sem dano":
          return "#00d000";
        default:
          return "#ccc";
      }
    }};
  }
`;
/* RESTO IGUAL */
export const CardsContainer = styled.div`
  gap: 1rem;
  display: flex;
  flex-direction: column;
`;

export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  cursor: pointer;
`;

export const IncidentHeader = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
`;

export const IncidentId = styled.span`
  font-size: 13px;
  font-family: "Inter", sans-serif;
  background: #fff1e4;
  color: #ff7a00;
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 600;
`;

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
  }
`;

export const IncidentLeft = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const IncidentRight = styled.div`
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const IncidentDateContainer = styled.div`
  display: flex;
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

/* TAG */
export const ClassificationTag = styled.span<{ level: string }>`
  padding: 3px 10px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 600;
  font-family: "Inter", sans-serif;

  background-color: ${({ level }) => {
    switch (level.toLowerCase()) {
      case "catastrófico":
        return "#fdeaea";
      case "grave":
        return "#ffe5e5";
      case "moderado":
        return "#fff1e4";
      case "leve":
        return "#fff8d6";
      case "sem dano":
        return "#e6f9ec";
      default:
        return "#f0f0f0";
    }
  }};

  color: ${({ level }) => {
    switch (level.toLowerCase()) {
      case "catastrófico":
        return "#920a0a";
      case "grave":
        return "#ff0000";
      case "moderado":
        return "#ff7a00";
      case "leve":
        return "#b38f00";
      case "sem dano":
        return "#00a63e";
      default:
        return "#555";
    }
  }};
`;

/* PAGINAÇÃO */
export const PaginationWrapper = styled.div`
  width: 100%;
  margin-top: 30px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

export const PaginationButton = styled.button<{ direction: "left" | "right" }>`
  padding: 8px 10px;
  border-radius: 8px;

  display: flex;
  align-items: center;
  gap: 6px;

  background: #ffffff;

  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #222;

  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background-color: #e4e4e4;
    color: #222;
  }

  &:disabled {
    background: #f5f5f5;
    color: #aaa;
    cursor: not-allowed;
  }
`;

export const PagesWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const PageButton = styled.button<{ selected?: boolean }>`
  min-width: 32px;
  height: 32px;

  border-radius: 8px;

  background: ${({ selected }) =>
    selected ? "#222" : "#ffffff"};

  color: ${({ selected }) => (selected ? "#fff" : "#333")};

  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 600;
  align-items: center;
  display: flex;
  justify-content: center;

  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background-color: #e4e4e4;
    color: #222;
  }
`;

export const Ellipsis = styled.span`
  font-size: 16px;
  color: #999;
  padding: 0 4px;
`;