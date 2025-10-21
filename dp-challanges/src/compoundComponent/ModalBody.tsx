import type { ReactNode } from "react"


const ModalBody = ({ children }: { children: ReactNode }) => {
  return (
    <div className="text-xl text-gray-500">
        { children }
    </div>
  )
}

export default ModalBody