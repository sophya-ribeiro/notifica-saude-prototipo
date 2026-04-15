import React from "react";
import { Select, MenuItem, type SelectChangeEvent } from "@mui/material";
import ChevronDownIcon from "../../assets/arrow-down.svg?react";

import {
  Container,
  Label,
  SelectWrapper,
} from "./styles";
import type { DropdownSelectProps } from "./types";

const DropdownSelect: React.FC<DropdownSelectProps> = ({
  label,
  value,
  minWidth = 100,
  height = 40,
  options,
  onChange,
}) => {
  const handleChange = (e: SelectChangeEvent<string>) => {
    onChange(e.target.value);
  };

  const muiSelectSx = {
    minWidth: minWidth,
    height: height,
    borderRadius: "10px",
    fontSize: 13,
    fontWeight: 500,
    fontFamily: "Inter, sans-serif",
    color: "#222",
    backgroundColor: "#fff",

    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#D5DBEA",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#C4C4C4",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderWidth: "1.5px",
      borderColor: "#D4D4D4",
    },
    "& .MuiSelect-icon": {
      right: 10,
      color: "#222",
    },
  };

  return (
    <Container>
      <Label>{label}</Label>

      <SelectWrapper>
        <Select
          size="medium"
          value={value}
          onChange={handleChange}
          sx={muiSelectSx}
          IconComponent={(props) => (
            <ChevronDownIcon
              {...props}
              width={14}
              strokeWidth={1.5}
              color="#222"
            />
          )}
          MenuProps={{
            PaperProps: {
              sx: {
                borderRadius: 2,
                mt: 0.5,
                fontSize: 14,
                boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.12)",
                border: "1.5px solid #dbdbdb",
              },
            },
            MenuListProps: {
              sx: {
                py: 0,
              },
            },
          }}
        >
          {options.map((opt) => {
            if (typeof opt === "string") {
              return (
                <MenuItem
                  key={opt}
                  value={opt}
                  sx={{ fontSize: 13.5, fontWeight: 500 }}
                >
                  {opt}
                </MenuItem>
              );
            }

            return (
              <MenuItem
                key={opt.value}
                value={opt.value}
                sx={{ fontSize: 13.5, fontWeight: 500 }}
              >
                {opt.label}
              </MenuItem>
            );
          })}
        </Select>
      </SelectWrapper>
    </Container>
  );
};

export default DropdownSelect;
