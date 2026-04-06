import SelectCardGroup from "../../../components/SelectCardGroup";
import {
  Question,
  QuestionSubtitle,
  StepContent,
  QuestionContent,
  SubQuestion,
  StepTitle,
  StepHeader,
  QuestionSpan,
  StepHeaderIcon,
} from "../styles";
import type { FormData } from "../types";
import { TextField } from "@mui/material";
import StepIcon from "../../../assets/step4.svg";

type Props = {
  data: FormData;
  setData: (data: FormData) => void;
};

const Step4 = ({ data, setData }: Props) => {
  return (
    <StepContent>
      <StepHeader>
        <StepHeaderIcon src={StepIcon} alt="Step 3"/>
        <StepTitle>Descrição do incidente</StepTitle>
      </StepHeader>

      <QuestionContent>
        <Question>Descreva o que aconteceu<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <TextField
          multiline
          minRows={4}
          fullWidth
          value={data.description}
          onChange={(e) =>
            setData({ ...data, description: e.target.value })
          }
          placeholder="Descreva o incidente de forma clara e objetiva..."
          sx={{
            "& .MuiInputBase-input": {
              fontSize: 12.5,
            },
            "& .MuiInputBase-input::placeholder": {
              fontSize: 12,
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.7
            },
          }}
        />
      </QuestionContent>

      <QuestionContent>
        <Question>Informe o seu papel na instituição<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <SelectCardGroup
          value={data.role}
          onChange={(value) =>
            setData({ ...data, role: value })
          }
          options={[
            { label: "Enfermeiro", value: "Enfermeiro" },
            { label: "Médico", value: "Médico" },
            { label: "Técnico de enfermagem", value: "Tecnico" },
            { label: "Farmacêutico", value: "Farmaceutico" },
            { label: "Fisioterapeuta", value: "Fisioterapeuta" },
            { label: "Residente", value: "Residente" },
            { label: "Estagiário", value: "Estagiario" },
            { label: "Gestor", value: "Gestor" },
            { label: "Paciente", value: "Paciente" },
            { label: "Familiar / acompanhante", value: "Familiar" },
            { label: "Outro", value: "Outro" },
            { label: "Prefiro não mencionar", value: "NaoInformar" },
          ]}
        />
      </QuestionContent>

      {data.role === "Outro" && (
        <QuestionContent>
          <SubQuestion>Informe seu papel</SubQuestion>

          <TextField
            fullWidth
            style={{ backgroundColor: "#fff", borderRadius: 7 }}
            value={data.otherRole || ""}
            onChange={(e) =>
              setData({ ...data, otherRole: e.target.value })
            }
            placeholder="Digite seu papel"
            sx={{
              "& .MuiInputBase-input": {
                fontSize: 12.5,
              },
              "& .MuiInputBase-input::placeholder": {
                fontSize: 12,
                fontFamily: "'Poppins', sans-serif",
                opacity: 0.7
              },
            }}
          />
        </QuestionContent>
      )}

      <QuestionContent>
        <Question>Identificação do notificador</Question>
        <QuestionSubtitle style={{ color: "#2f4fff" }}>Preenchimento opcional</QuestionSubtitle>

        <SubQuestion>Nome</SubQuestion>
        <TextField
          fullWidth
          placeholder="Digite seu nome completo"
          style={{ backgroundColor: "#fff", borderRadius: 7 }}
          value={data.name || ""}
          onChange={(e) =>
            setData({ ...data, name: e.target.value })
          }
          sx={{
            marginBottom: 1.5,
            "& .MuiInputBase-input": {
              fontSize: 12.5,
            },
            "& .MuiInputBase-input::placeholder": {
              fontSize: 12,
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.7
            },
          }}
        />

        <SubQuestion>Contato</SubQuestion>
        <TextField
          fullWidth
          style={{ backgroundColor: "#fff", borderRadius: 7 }}
          placeholder="Digite seu email ou telefone"
          value={data.contact || ""}
          onChange={(e) =>
            setData({ ...data, contact: e.target.value })
          }
          sx={{
            "& .MuiInputBase-input": {
              fontSize: 12.5,
            },
            "& .MuiInputBase-input::placeholder": {
              fontSize: 12,
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.7
            },
          }}
        />
      </QuestionContent>
    </StepContent>
  );
};

export default Step4;