export const ClassificationTag = styled.span<{ level: string }>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  font-family: "Inter", sans-serif;
  color: #fff;
  width: fit-content;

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
        return "#999";
    }
  }};

  /* ajuste pra contraste no amarelo */
  ${({ level }) =>
    level.toLowerCase() === "leve" &&
    `
    color: #222;
  `}
`;