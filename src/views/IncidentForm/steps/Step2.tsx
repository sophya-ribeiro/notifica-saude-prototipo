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
import StepIcon from "../../../assets/step2.svg";

type Props = {
  data: FormData;
  setData: (data: FormData) => void;
};

const Step2 = ({ data, setData }: Props) => {
  return (
    <StepContent>
      <StepHeader>
        <StepHeaderIcon src={StepIcon} alt="Step 2"/>
        <StepTitle>Informações sobre o paciente envolvido</StepTitle>
      </StepHeader>

      <QuestionContent>
        <Question>Faixa etária do paciente envolvido<QuestionSpan>*</QuestionSpan></Question>
        <QuestionSubtitle>*Preenchimento obrigatório</QuestionSubtitle>

        <SelectCardGroup
          value={data.age}
          onChange={(value) =>
            setData({ ...data, age: value })
          }
          options={[
            { label: "Recém-nascido", value: "Recém-nascido" },
            { label: "0–1 ano", value: "0–1" },
            { label: "2–12 anos", value: "2–12" },
            { label: "13–17 anos", value: "13–17" },
            { label: "18–59 anos", value: "18–59" },
            { label: "60+ anos", value: "60+" },
          ]}
        />
      </QuestionContent>

      <QuestionContent>
        <Question style={{ marginBottom: "0.8rem" }}>Sexo do paciente</Question>

        <SelectCardGroup
          value={data.gender}
          onChange={(value) =>
            setData({ ...data, gender: value })
          }
          options={[
            { label: "Feminino", value: "Feminino" },
            { label: "Masculino", value: "Masculino" },
          ]}
        />
      </QuestionContent>
    </StepContent>
  );
};

export default Step2;