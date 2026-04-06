import SelectCardGroup from "../../../components/SelectCardGroup";
import {
  Question,
  QuestionSubtitle,
  StepContent,
  QuestionContent,
  StepTitle,
  StepHeader,
  QuestionSpan,
  StepHeaderIcon,
} from "../styles";
import type { FormData } from "../types";
import StepIcon from "../../../assets/step3.svg";

type Props = {
  data: FormData;
  setData: (data: FormData) => void;
};

const Step3 = ({ data, setData }: Props) => {
  return (
    <StepContent>
      <StepHeader>
        <StepHeaderIcon src={StepIcon} alt="Step 3"/>
        <StepTitle>Momento e local do incidente</StepTitle>
      </StepHeader>

      <QuestionContent>
        <Question>Data em que ocorreu o incidente<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <input
          type="date"
          value={data.date}
          onChange={(e) =>
            setData({ ...data, date: e.target.value })
          }
          style={{
            padding: "8px",
            borderRadius: 4,
            border: "1px solid #ccc",
            fontSize: 14,
            maxWidth: 150,
          }}
        />
      </QuestionContent>

      <QuestionContent>
        <Question>Turno que ocorreu o incidente<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <SelectCardGroup
          value={data.shift}
          onChange={(value) =>
            setData({ ...data, shift: value })
          }
          options={[
            { label: "Manhã", value: "Manhã" },
            { label: "Tarde", value: "Tarde" },
            { label: "Noite", value: "Noite" },
          ]}
        />
      </QuestionContent>

      <QuestionContent>
        <Question>Setor onde ocorreu o incidente<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <SelectCardGroup
          value={data.shift}
          onChange={(value) =>
            setData({ ...data, shift: value })
          }
          options={[
            { label: "Clínica Médica Adulto", value: "Clínica Médica Adulto" },
            { label: "Clínica Cirúrgica Adulto", value: "Clínica Cirúrgica Adulto" },
            { label: "Clínica Médica Pediátrica", value: "Clínica Médica Pediátrica" },
            { label: "Clínica Cirúrgica Pediátrica", value: "Clínica Cirúrgica Pediátrica" },
            { label: "UTI", value: "UTI" },
            { label: "Centro cirúrgico", value: "Centro cirúrgico" },
            { label: "Pronto atendimento / emergência", value: "Pronto atendimento / emergência" },
            { label: "Ambulatório", value: "Ambulatório" },
            { label: "Farmácia", value: "Farmácia" },
            { label: "Diagnóstico por imagem", value: "Diagnóstico por imagem" },
            { label: "Laboratório", value: "Laboratório" },
            { label: "Outro", value: "Outro" },
          ]}
        />
      </QuestionContent>
    </StepContent>
  );
};

export default Step3;