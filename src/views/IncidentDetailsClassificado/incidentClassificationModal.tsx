import { useState } from "react";
import Modal from "../../components/Modal";
import SelectCardGroup from "../../components/SelectCardGroup";
import { Button, Card, CardFixo } from "../IncidentForm/styles";
import { CardTitle } from "../Home/styles";
import { FormQuestion } from "./styles";
import { TextField } from "@mui/material";

const IncidentClassificationModal = ({ open, onClose }) => {
  const [data, setData] = useState({
    classification: "adverse",
    damage: "leve",
    neverEvent: "",
    types: ["identificacao"],
    involves: ["paciente"],
    observation: "Paciente admitido na ala de clínica médica com pulseira de identificação gerada incorretamente pelo sistema. A equipe de enfermagem identificou a divergência antes de qualquer procedimento, evitando dano direto ao paciente."
  });

  const isAdverse = data.classification === "adverse";
  const isNeverEvent = data.damage === "never";

  const handleSubmit = () => {
    console.log("Classificação:", data);
    setData(prev => ({
      ...prev,
      involves: ["Sistema"]
    }));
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
        <CardTitle style={{ color: "#222", fontSize: 14 }}>Editar classificação do incidente</CardTitle>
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
                { label: "Circunstância notificável - situação de risco que poderia causar dano", value: "circumstance", title: "ex.: cama sem grades, equipamentos sem manutenção" },
                { label: "Near Miss - um incidente que não atingiu o paciente", value: "nearmiss", title: "ex.: uma bolsa de sangue foi conectada ao acesso venoso do paciente errado, mas o erro foi detectado antes do início da transfusão" },
                { label: "Incidente sem dano - um evento atingiu o paciente, mas não resultou em dano perceptível", value: "nodamage", title: "ex.: se uma bolsa de sangue foi transfundida, mas não era incompatível" },
                { label: "Evento adverso - um incidente que resulta em dano a um paciente", value: "adverse", title: "ex.: se a bolsa de sangue errada foi transfundida e o paciente morreu de uma reação hemolítica" },
              ]}
            />
          </div>

          {/* GRAU DO DANO */}
          {isAdverse && (
            <div>
              <FormQuestion>Classifique o grau do dano</FormQuestion>
              <SelectCardGroup
                value={data.damage}
                onChange={(value) =>
                  setData({ ...data, damage: value, neverEvent: "" })
                }
                options={[
                  { label: "Leve - sintomas leves, intervenção mínima", value: "leve" },
                  { label: "Moderado - risco de vida ou dano permanente", value: "moderado" },
                  { label: "Grave - risco de vida ou dano permanente", value: "grave" },
                  { label: "Óbito - morte causada pelo dano", value: "obito" },
                  { label: "Never Events - eventos que nunca deveriam ocorrer nos serviços de saúde", value: "never" },
                ]}
              />
            </div>
          )}

          {/* NEVER EVENT */}
          {isNeverEvent && (
            <div>
              <FormQuestion>Selecione o tipo de Never Event</FormQuestion>
              <SelectCardGroup
                value={data.neverEvent}
                onChange={(value) => setData({ ...data, neverEvent: value })}
                options={[
                  { label: "Alta ou liberação de paciente incapaz para pessoa não autorizada", value: "alta_nao_autorizada" },
                  { label: "Contaminação na administração de O2 ou gases medicinais", value: "contaminacao_gases" },
                  { label: "Desaparecimento do corpo de recém-nascido após óbito", value: "desaparecimento_rn" },
                  { label: "Exodontia de dente errado", value: "exodontia_errada" },
                  { label: "Administração de gás errado", value: "gas_errado" },
                  { label: "Fertilização com gametas errados", value: "fertilizacao_errada" },
                  { label: "Lesão grave por queda do paciente", value: "lesao_queda" },
                  { label: "Lesão por pressão estágio 3", value: "lpp_estagio_3" },
                  { label: "Lesão por pressão estágio 4", value: "lpp_estagio_4" },
                  { label: "Lesão por pressão não classificável", value: "lpp_nao_classificavel" },
                  { label: "Óbito associado à queda do paciente", value: "obito_queda" },
                  { label: "Óbito intra ou pós-operatório em paciente ASA 1", value: "obito_asa1" },
                  { label: "Óbito ou lesão grave por fuga de paciente", value: "obito_fuga" },
                  { label: "Óbito ou lesão grave por choque elétrico", value: "obito_choque" },
                  { label: "Óbito ou lesão grave por objeto metálico em ressonância", value: "obito_ressonancia" },
                  { label: "Óbito ou lesão grave por contenção física ou grades", value: "obito_contencao" },
                  { label: "Óbito ou lesão grave por queimadura", value: "obito_queimadura" },
                  { label: "Óbito ou lesão grave por perda de amostra biológica", value: "obito_amostra" },
                  { label: "Óbito ou lesão grave de recém-nascido no parto (baixo risco)", value: "obito_rn_parto" },
                  { label: "Falha na comunicação de exames laboratoriais", value: "falha_lab" },
                  { label: "Falha na comunicação de exames radiológicos", value: "falha_radio" },
                  { label: "Óbito ou lesão materna grave no parto (baixo risco)", value: "obito_materno" },
                  { label: "Cirurgia em local errado", value: "cirurgia_local_errado" },
                  { label: "Cirurgia em lado errado do corpo", value: "cirurgia_lado_errado" },
                  { label: "Cirurgia em paciente errado", value: "cirurgia_paciente_errado" },
                  { label: "Queda de recém-nascido durante o parto", value: "queda_rn" },
                  { label: "Cirurgia errada realizada", value: "cirurgia_errada" },
                  { label: "Retenção de corpo estranho pós-cirurgia", value: "corpo_estranho" },
                  { label: "Suicídio ou tentativa com lesão grave durante assistência", value: "suicidio" },
                  { label: "Troca de bebês", value: "troca_bebes" },
                ]}
              />
            </div>
          )}

          {/* TIPO */}
          {!isNeverEvent && (
            <div>
              <FormQuestion>Tipo de incidente</FormQuestion>
              <SelectCardGroup
                multiple
                value={data.types}
                onChange={(value) => setData({ ...data, types: value })}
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
          )}

          {/* ENVOLVE */}
          {!isNeverEvent && (
            <div>
              <FormQuestion>O incidente envolve</FormQuestion>
              <SelectCardGroup
                multiple
                value={data.involves}
                onChange={(value) => setData({ ...data, involves: value })}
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
          )}

          {/* OBSERVAÇÃO */}
          <div>
            <FormQuestion>Observações do NSP</FormQuestion>
            <TextField
              multiline
              minRows={4}
              fullWidth
              value={data.observation}
              onChange={(e) => setData({ ...data, observation: e.target.value })}
              sx={{
                "& .MuiInputBase-input": { fontSize: 12.5 },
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

export default IncidentClassificationModal;