import type { ModalProps } from "./utils/componentTypes"


const Modal = ({ header, content, footer }: ModalProps) => {
  return (
    <div>
        <h3>{header}</h3>
        <div>
            {content}
            <footer>
                {footer}
            </footer>
        </div>
    </div>
  )
}

export default Modal