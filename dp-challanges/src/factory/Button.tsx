import type { ButtonProps } from "./utils/componentTypes"


const Button = ({ label, onClick, disabled }: ButtonProps) => {
  return (
    <div>
        <button
        className="p-4 px-10 border rounded bg-black text-white"
        onClick={onClick}
        disabled={disabled}
        >
            {label}
        </button>
    </div>
  )
}

export default Button