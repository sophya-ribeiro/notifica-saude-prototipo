import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

export const ModalContainer = styled.div`
  width: 800px;
  max-width: 95%;
  max-height: 90vh;

  background: #fff;
  border-radius: 12px;

  display: flex;
  flex-direction: column;

  overflow: hidden;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
`;