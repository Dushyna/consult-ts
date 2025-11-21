import "./styles.css";
import type { ButtonProps } from "./types.ts";

// interface ButtonProps {
//   type: "button" | "submit" | "reset";
//   name: string;
//   onClick: () => void;
//   disabled: boolean;
// }

function Button({
  type = "button",
  name,
  onClick,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      className="button"
      disabled={disabled}
      type={type}
      onClick={onClick}
    >
      {name}
    </button>
  );
}

export default Button;
