import { useState } from "react";
import Modal from "../../components/Modal";
import { Button, Card, CardFixo } from "../IncidentForm/styles";
import { CardSubtitle, CardTitle } from "../Home/styles";
import { FormQuestion } from "./styles";
import { TextField, MenuItem, Select, FormControl } from "@mui/material";

const mockInfo = {
  descricao:
    "Paciente escorregou no corredor durante a limpeza do piso. O aviso de piso molhado estava posicionado, porém o paciente não visualizou a sinalização e acabou caindo. Não houve lesões aparentes, mas o paciente relatou dor leve no quadril direito.",
  dataIncidente: "2025-03-20",
  turno: "Manhã (07h-13h)",
  instituicao: "Santa Casa Campo Grande",
  setor: "Maternidade",
  faixaEtaria: "60 anos ou mais",
  sexo: "Masculino",
};

const IncidentEditInfoModal = ({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: (setor: string) => void }) => {
  const [data, setData] = useState(mockInfo);

  const handleChange = (field: string, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    onSave("Clínica Médica Adulto");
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
          background: "#fff",
        }}
      >
        <CardTitle style={{ color: "#222", fontSize: 14 }}>
          Editar informações gerais
        </CardTitle>
        <CardSubtitle style={{ color: "#555", fontSize: 13 }}>
          Altere os dados da notificação conforme necessário
        </CardSubtitle>
      </CardFixo>

      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          minHeight: 0,
          padding: 0,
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
            gap: 20,
          }}
        >
          {/* DATA + TURNO */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <FormQuestion>Data do incidente</FormQuestion>
              <TextField
                type="date"
                fullWidth
                value={data.dataIncidente}
                onChange={(e) => handleChange("dataIncidente", e.target.value)}
                sx={{ "& .MuiInputBase-input": { fontSize: 12.5, fontFamily: "'Inter', sans-serif" } }}
              />
            </div>

            <div>
              <FormQuestion>Turno</FormQuestion>
              <FormControl fullWidth>
                <Select
                  value={data.turno}
                  onChange={(e) => handleChange("turno", e.target.value)}
                  sx={{ fontSize: 12.5, fontFamily: "'Inter', sans-serif" }}
                >
                  <MenuItem value="Manhã (07h-13h)">Manhã (07h-13h)</MenuItem>
                  <MenuItem value="Tarde (13h-19h)">Tarde (13h-19h)</MenuItem>
                  <MenuItem value="Noite (19h-07h)">Noite (19h-07h)</MenuItem>
                  <MenuItem value="Não sei informar">Não sei informar</MenuItem>
                </Select>
              </FormControl>
            </div>
          </div>

          {/* INSTITUIÇÃO + SETOR */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <FormQuestion>Instituição</FormQuestion>
              <TextField
                fullWidth
                value={data.instituicao}
                onChange={(e) => handleChange("instituicao", e.target.value)}
                sx={{ "& .MuiInputBase-input": { fontSize: 12.5, fontFamily: "'Inter', sans-serif" } }}
              />
            </div>

            <div>
              <FormQuestion>Setor</FormQuestion>
              <FormControl fullWidth>
                <Select
                  value={data.setor}
                  onChange={(e) => handleChange("setor", e.target.value)}
                  sx={{ fontSize: 12.5, fontFamily: "'Inter', sans-serif" }}
                >
                  <MenuItem value="Maternidade">Maternidade</MenuItem>
                  <MenuItem value="Clínica Médica Adulto">Clínica Médica Adulto</MenuItem>
                  <MenuItem value="Clínica Cirúrgica Adulto">Clínica Cirúrgica Adulto</MenuItem>
                  <MenuItem value="Clínica Médica Pediátrica">Clínica Médica Pediátrica</MenuItem>
                  <MenuItem value="Clínica Cirúrgica Pediátrica">Clínica Cirúrgica Pediátrica</MenuItem>
                  <MenuItem value="UTI">UTI</MenuItem>
                  <MenuItem value="Centro cirúrgico">Centro cirúrgico</MenuItem>
                  <MenuItem value="Pronto atendimento / emergência">Pronto atendimento / emergência</MenuItem>
                  <MenuItem value="Ambulatório">Ambulatório</MenuItem>
                  <MenuItem value="Farmácia">Farmácia</MenuItem>
                  <MenuItem value="Diagnóstico por imagem">Diagnóstico por imagem</MenuItem>
                  <MenuItem value="Laboratório">Laboratório</MenuItem>
                  <MenuItem value="Outro">Outro</MenuItem>
                </Select>
              </FormControl>
            </div>
          </div>

          {/* FAIXA ETÁRIA + SEXO */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <FormQuestion>Idade do paciente</FormQuestion>
              <FormControl fullWidth>
                <Select
                  value={data.faixaEtaria}
                  onChange={(e) => handleChange("faixaEtaria", e.target.value)}
                  sx={{ fontSize: 12.5, fontFamily: "'Inter', sans-serif" }}
                >
                  <MenuItem value="Recém-nascido">Recém-nascido</MenuItem>
                  <MenuItem value="0-1 ano">0-1 ano</MenuItem>
                  <MenuItem value="2-12 anos">2-12 anos</MenuItem>
                  <MenuItem value="13-17 anos">13-17 anos</MenuItem>
                  <MenuItem value="18-59 anos">18-59 anos</MenuItem>
                  <MenuItem value="60 anos ou mais">60 anos ou mais</MenuItem>
                  <MenuItem value="Não sei informar">Não sei informar</MenuItem>
                </Select>
              </FormControl>
            </div>

            <div>
              <FormQuestion>Sexo</FormQuestion>
              <FormControl fullWidth>
                <Select
                  value={data.sexo}
                  onChange={(e) => handleChange("sexo", e.target.value)}
                  sx={{ fontSize: 12.5, fontFamily: "'Inter', sans-serif" }}
                >
                  <MenuItem value="Feminino">Feminino</MenuItem>
                  <MenuItem value="Masculino">Masculino</MenuItem>
                  <MenuItem value="Outro">Outro</MenuItem>
                  <MenuItem value="Não sei informar">Não sei informar</MenuItem>
                </Select>
              </FormControl>
            </div>
          </div>
        </div>

        <CardFixo
          style={{
            borderTop: "1.5px solid #eee",
            padding: "1rem 2rem",
            background: "#fff",
          }}
        >
          <Button $secondary onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>
            Salvar alterações
          </Button>
        </CardFixo>
      </Card>
    </Modal>
  );
};

export default IncidentEditInfoModal;