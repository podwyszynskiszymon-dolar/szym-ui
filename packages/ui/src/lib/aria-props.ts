/** Prop names used across the kit, mapped to the names React Aria expects. */
export interface KitFieldProps {
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
}

type Renamed =
  | "isDisabled"
  | "isReadOnly"
  | "isRequired"
  | "isInvalid"
  | "onChange"
  | "children"
  | "className"
  | "style";

/** React Aria props with kit naming: `disabled`, `onValueChange` and so on. */
export type KitProps<P, Value> = Omit<P, Renamed> &
  KitFieldProps & {
    onValueChange?: (value: Value) => void;
    className?: string;
  };

export function toAriaProps<P extends KitFieldProps & { onValueChange?: unknown }>({
  disabled,
  readOnly,
  required,
  invalid,
  onValueChange,
  ...rest
}: P) {
  return {
    ...rest,
    isDisabled: disabled,
    isReadOnly: readOnly,
    isRequired: required,
    isInvalid: invalid,
    onChange: onValueChange,
  };
}
