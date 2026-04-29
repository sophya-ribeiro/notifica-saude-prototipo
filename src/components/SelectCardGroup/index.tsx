import { RadioGroup, FormControlLabel, Radio } from "@mui/material";
import { styled } from "@mui/material/styles";

type Option = {
  label: string;
  value: string;
  title?: string;
};

type Props = {
  value: string | undefined;
  onChange: (value: string) => void;
  options: Option[];
};

const StyledRadio = styled(Radio)(() => ({
  padding: 0,
  marginRight: 8,
  borderRadius: 3,
  border: "solid 1px #585858",

  "& .MuiSvgIcon-root": {
    display: "none",
  },

  "&::before": {
    content: '""',
    width: 13,
    height: 13,
    backgroundColor: "#ffffff",
    display: "inline-block",
    borderRadius: 3,
  },

  "&.Mui-checked::before": {
    backgroundColor: "#2F4FFF",
    content: '"✓"',
    color: "#fff",
    fontSize: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 0,
    fontWeight: 600,
  },
}));

const StyledLabel = styled(FormControlLabel)(() => ({
  margin: 0,
  padding: "2px",
  display: "flex",
  alignItems: "center",

  "& .MuiTypography-root": {
    fontSize: 13,
    color: "#222",
    fontWeight: 500,
    fontFamily: "'Poppins', sans-serif"
  },
}));

export default function SelectCardGroup({
  value,
  onChange,
  options,
}: Props) {
  return (
    <RadioGroup
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt) => (
        <StyledLabel
          key={opt.value}
          value={opt.value}
          control={<StyledRadio />}
          label={opt.label}
          title={opt.title}
        />
      ))}
    </RadioGroup>
  );
}