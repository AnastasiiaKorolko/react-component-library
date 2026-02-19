export interface InputProps {
  type?: 'text' | 'password' | 'number';
  clearable?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}