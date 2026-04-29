import styled from "styled-components";

/* CARD PRINCIPAL */
export const DetailsCard = styled.div`
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 16px;
  padding: 15px;
  font-family: "Inter", sans-serif !important;
`;

/* HEADER */
export const DetailsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
  font-family: "Inter", sans-serif !important;

  span {
    font-family: "Inter", sans-serif !important;
    font-size: 13px;
    font-weight: 600;
    color: #222;
  }
`;

/* SEÇÕES */
export const Section = styled.div`
  border: 1px solid #e9e9e9;
  border-radius: 12px;
  margin-bottom: 16px;
  font-family: "Inter", sans-serif !important;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
`;

export const Badge = styled.span`
  background: #f0f0f0;
  padding: 6px 10px;
  font-family: "Inter", sans-serif !important;
  border-radius: 6px;
`;

export const SectionHeader = styled.div`
  padding: 12px 16px;
  background: #e1e4f1;
  font-weight: 600;
  font-family: "Inter", sans-serif !important;

  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
`;

export const SectionContent = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  font-family: "Inter", sans-serif !important;
  gap: 10px;
`;

/* ELEMENTOS */
export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`;

export const Label = styled.span`
  font-weight: 500;
  font-size: 13px;
  font-family: "Inter", sans-serif !important;
`;

export const TitleLabel = styled.span`
  font-weight: 700;
  font-size: 13px;
  font-family: "Inter", sans-serif !important;
`;

export const Value = styled.span`
  font-size: 13px;
  color: #222;
  font-family: "Inter", sans-serif !important;
`;

/* BUTTON */
export const Button = styled.button`
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: 8px;
  border: none;
  display: flex;
  align-items: center;
  gap: 1rem;
  width: fit-content;
  background: linear-gradient(90deg, #2f4fff 0%, #1d2fd6 100%);
  color: #fff;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  text-align: center;
  transition: 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

export const EditButton = styled.button`
  margin-top: 10px;
  padding: 4px 12px;
  border-radius: 6px;
  border: 1.5px solid #656565;

  display: flex;
  align-items: center;
  gap: 6px;
  width: fit-content;

  background: #fff;
  color: #2e2e2e;

  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 12px;

  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4fc; /* mesmo tom dos headers */
    border-color: #2f4fff;
    color: #2f4fff;

    svg {
      fill: #2f4fff;
    }
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const IncidentId = styled.p`
  font-size: 13.5px;
  font-family: "Inter", sans-serif;
  background: #fff1e4;
  color: #ff7a00;
  padding: 5px 13px;
  border-radius: 6px;
  font-weight: 700;
`;

/* ICON COLLAPSE */
export const CollapseIcon = styled.div<{ open: boolean }>`
  width: 8px;
  height: 8px;
  border-right: 2px solid #333;
  border-bottom: 2px solid #333;
  font-family: "Inter", sans-serif !important;

  transform: ${({ open }) =>
    open ? "rotate(45deg)" : "rotate(-135deg)"};

  transition: 0.2s;
`;

export const HistoricoSpan = styled.span`
  background: #f3e4d6;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  font-family: "Inter", sans-serif !important;
  margin: 0 6px;
`;

export const ContainerInfo = styled.div`
  display: flex;
  gap: 24px;
`;

export const NotifierCard = styled.div`
  border: 1px solid #ddd;
  border-radius: 16px;
  padding: 10px 20px;
  gap: 5px;
  background: #fafafa;

  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const Line = styled.div`
  width: 100%;
  height: 1px;
  background: #e9e9e9;
  margin-bottom: 12px;
`;

export const SectionInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: justify;
`;

export const ProfileIconWrapper = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #FF7A00;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 10px;

  img {
    width: 30px;
    opacity: 0.7;
  }
`;

export const NotifierName = styled.p`
  font-size: 15px;
  font-weight: 600;
  font-family: "Inter", sans-serif !important;
  margin: 0;
`;

export const NotifierType = styled.span`
  font-size: 13px;
  font-family: "Inter", sans-serif !important;
  color: #666;
`;

export const DescriptionTitle = styled.p`
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 8px;
`;

export const DescriptionText = styled.p`
  color: #222;
  margin-top: 6px;
  line-height: 1.5;
  font-size: 13px;
  font-weight: 500;
  font-family: "Inter", sans-serif !important;
`;

export const SmallText = styled.span`
  font-size: 11px;
  color: #999;
  margin-left: 8px;
`;

export const FormQuestion = styled.h3`
  font-size: 13.5px;
  font-family: "Inter", sans-serif;
  background: #e1e4f1;
  color: #222;
  padding: 5px 13px;
  margin-bottom: 12px;
  border-radius: 6px;
  font-weight: 700;
`;

export const ClassificationContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 12px;
`;

export const ClassificationItem = styled.div`
  border: 1px solid #e9e9e9;
  border-radius: 12px;
  overflow: hidden;
  font-family: "Inter", sans-serif !important;
  display: flex;
  flex-direction: column;
`;

export const ClassificationHeader = styled.div`
  background: #f3f4fc;
  padding: 6px 10px;
  font-size: 12.5px;
  font-weight: 600;
  font-family: "Inter", sans-serif !important;
  color: #222;
`;

export const ClassificationValue = styled.div`
  padding: 10px;
  font-size: 13px;
  font-family: "Inter", sans-serif !important;
  color: #222;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 10px;
`;

export const InfoItem = styled.div<{ $full?: boolean }>`
  border: 1px solid #e9e9e9;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  ${({ $full }) => $full && `
    grid-column: span 2;
  `}
`;