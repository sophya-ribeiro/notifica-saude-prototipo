import { useState } from "react";
import Modal from "../../components/Modal";
import SelectCardGroup from "../../components/SelectCardGroup";
import { Button, Card, CardFixo } from "../IncidentForm/styles";
import { CardSubtitle, CardTitle } from "../Home/styles";
import { FormQuestion } from "./styles";
import { TextField } from "@mui/material";

const IncidentClassificationModalClassificado = ({ open, onClose }) => {
  const [data, setData] = useState({
    classification: "",
    damage: "",
    neverEvent: "",
    types: [],
    involves: [],
    observation: ""
  });

  const isAdverse = data.classification === "adverse";
  const isNeverEvent = data.damage === "never";

  const handleSubmit = () => {
    console.log("Classificação:", data);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <CardFixo
        style={{
          justifyContent: "flex-start",
          borderBottom: "1.5px solid #eee",
          display: "flex",
          flexDirection: "column",
          gap: 0,
          padding: "1rem 2rem",
          background: "#fff"
        }}
      >
        <CardTitle style={{ color: "#222", fontSize: 14 }}>Classificar incidente</CardTitle>
        <CardSubtitle style={{ color: "#222", fontSize: 13 }}>Defina a classificação e os detalhes do incidente registrado</CardSubtitle>
      </CardFixo>
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          minHeight: 0,
          padding: 0
        }}
      >


        <div
          style={{
            flex: 1,
            overflowY: "auto",
            minHeight: 0,
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: 20
          }}
        >

          {/* CLASSIFICAÇÃO */}
          <div>
            <FormQuestion>Defina a classificação do incidente</FormQuestion>

            <SelectCardGroup
              value={data.classification}
              onChange={(value) =>
                setData({ ...data, classification: value, damage: "", neverEvent: "" })
              }
              options={[
                { label: "Circunstância notificável", value: "circumstance" },
                { label: "Near Miss", value: "nearmiss" },
                { label: "Incidente sem dano", value: "nodamage" },
                { label: "Evento adverso", value: "adverse" },
              ]}
            />
          </div>

          {/* GRAU DO DANO */}
          {isAdverse && (
            <div>
              <FormQuestion>Grau do dano</FormQuestion>

              <SelectCardGroup
                value={data.damage}
                onChange={(value) =>
                  setData({ ...data, damage: value, neverEvent: "" })
                }
                options={[
                  { label: "Leve", value: "leve" },
                  { label: "Moderado", value: "moderado" },
                  { label: "Grave", value: "grave" },
                  { label: "Óbito", value: "obito" },
                  { label: "Never Event", value: "never" },
                ]}
              />
            </div>
          )}

          {/* NEVER EVENT */}
          {isNeverEvent && (
            <div>
              <FormQuestion>Tipo de Never Event</FormQuestion>

              <SelectCardGroup
                value={data.neverEvent}
                onChange={(value) =>
                  setData({ ...data, neverEvent: value })
                }
                options={[
                  { label: "Cirurgia em paciente errado", value: "cirurgia_errada" },
                  { label: "Queda com óbito", value: "queda_obito" },
                  { label: "Troca de bebês", value: "troca_bebes" },
                ]}
              />
            </div>
          )}

          {/* TIPO */}
          <div>
            <FormQuestion>Tipo de incidente</FormQuestion>

            <SelectCardGroup
              multiple
              value={data.types}
              onChange={(value) =>
                setData({ ...data, types: value })
              }
              options={[
                { label: "Erro de medicação", value: "medicacao" },
                { label: "Falha na identificação", value: "identificacao" },
                { label: "Queda", value: "queda" },
                { label: "Lesão por pressão", value: "lesao_pressao" },
                { label: "Infecção", value: "infeccao" },
                { label: "Comunicação", value: "comunicacao" },
                { label: "Equipamento", value: "equipamento" },
                { label: "Outro", value: "outro" },
              ]}
            />
          </div>

          {/* ENVOLVE */}
          <div>
            <FormQuestion>O incidente envolve</FormQuestion>

            <SelectCardGroup
              multiple
              value={data.involves}
              onChange={(value) =>
                setData({ ...data, involves: value })
              }
              options={[
                { label: "Profissional de saúde", value: "profissional" },
                { label: "Paciente", value: "paciente" },
                { label: "Familiar/acompanhante", value: "familiar" },
                { label: "Equipamento", value: "equipamento" },
                { label: "Sistema", value: "sistema" },
                { label: "Ambiente físico", value: "ambiente" },
              ]}
            />
          </div>

          {/* OBSERVAÇÃO */}
          <div>
            <FormQuestion>Observações do NSP</FormQuestion>

            <TextField
              multiline
              minRows={4}
              fullWidth
              placeholder="Adicione observações relevantes sobre a classificação, como fatores contribuintes ou informações adicionais..."
              sx={{
                "& .MuiInputBase-input": {
                  fontSize: 12.5,
                },
                "& .MuiInputBase-input::placeholder": {
                  fontSize: 13,
                  fontFamily: "'Inter', sans-serif",
                  opacity: 0.7
                },
              }}
            />
          </div>

        </div>

        <CardFixo
          style={{
            borderTop: "1.5px solid #eee",
            padding: "1rem 2rem",
            background: "#fff"
          }}
        >
          <Button $secondary onClick={onClose}>
            Cancelar
          </Button>

          <Button onClick={handleSubmit}>
            Salvar classificação
          </Button>
        </CardFixo>

      </Card>
    </Modal>
  );
};

export default IncidentClassificationModalClassificado;