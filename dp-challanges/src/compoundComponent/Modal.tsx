import type { ReactNode } from "react"
import ModalTitle from "./ModalTitle"
import ModalBody from "./ModalBody";
import ModalFooter from "./ModalFooter";


const Modal = ({ children }: { children: ReactNode}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex flex-col items-center justify-center">
        <div className="w-100 h-50 p-4 bg-white rounded flex flex-col items-center ">
            {children}
        </div>
        
    </div>
  )
}

Modal.title = ModalTitle;
Modal.body = ModalBody;
Modal.footer = ModalFooter;

export default Modal