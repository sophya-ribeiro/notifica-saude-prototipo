import SelectCardGroup from "../../../components/SelectCardGroup";
import { Question, QuestionSubtitle, StepContent, QuestionContent, StepTitle, StepHeader, QuestionSpan, StepHeaderIcon } from "../styles";
import type { FormData } from "../types";
import StepIcon from "../../../assets/step1.svg";

type Props = {
  data: FormData;
  setData: (data: FormData) => void;
};

const Step1 = ({ data, setData }: Props) => {
  return (
    <StepContent>
      <StepHeader>
        <StepHeaderIcon src={StepIcon} alt="Step 1"/>
        <StepTitle>Informações iniciais</StepTitle>
      </StepHeader>

      <QuestionContent>
        <Question>Selecione a instituição de Saúde onde ocorreu o incidente<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <SelectCardGroup
          value={data.institution}
          onChange={(value) =>
            setData({ ...data, institution: value })
          }
          options={[
            { label: "HUMAP", value: "HUMAP" },
            { label: "Hospital Regional MS", value: "Hospital Regional MS" },
            { label: "Santa Casa Campo Grande", value: "Santa Casa Campo Grande" },
            { label: "UNIMED Campo Grande", value: "UNIMED Campo Grande" },
          ]}
        />
      </QuestionContent>

      <QuestionContent>
        <Question>O incidente envolve paciente?<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <SelectCardGroup
          value={data.hasPatient}
          onChange={(value) => setData({ ...data, hasPatient: value })}
          options={[
            { label: "Sim", value: "yes" },
            { label: "Não", value: "no" },
          ]}
        />
      </QuestionContent>
    </StepContent>
  );
};

export default Step1;