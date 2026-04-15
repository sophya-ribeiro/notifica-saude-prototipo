export type DropdownOption =
  | string
  | {
      label: string;
      value: string;
    };

export interface DropdownSelectProps {
  label: string;
  value: string;
  height?: number | string;
  minWidth?: number | string;
  options: DropdownOption[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (value: any) => void;
}