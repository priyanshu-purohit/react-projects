import type { ReactNode } from "react"


const ModalTitle = ({ children }: { children: ReactNode }) => {
  return (
    <div className="font-bold text-2xl">
        {children}
    </div>
  )
}

export default ModalTitle