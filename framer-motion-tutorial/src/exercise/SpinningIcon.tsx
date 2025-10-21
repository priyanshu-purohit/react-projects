import { motion } from "framer-motion"

const SpinningIcon = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-black">
        <motion.img
        className="w-80 h-80 object-cover rounded-full"
        initial={{ rotate: 0}}
        animate={{ rotate: 360}}
        transition={{ duration: 2, repeat: Infinity}}
        src="https://images.unsplash.com/photo-1537420327992-d6e192287183?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Image"
        />
    </div>
  )
}

export default SpinningIcon