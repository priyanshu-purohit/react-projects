import type { ReactNode } from "react"


const ModalFooter = ({ children }: { children: ReactNode }) => {
  return (
    <div className="text-gray-500">{ children }</div>
  )
}

export default ModalFooter