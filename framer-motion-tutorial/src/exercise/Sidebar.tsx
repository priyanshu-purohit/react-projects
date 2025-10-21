import { motion } from "framer-motion"
import { useState } from "react"

const variants = {
  hidden: { x: '-100%' },
  visible: { x: '0%' },
}


const Sidebar = () => {

    const [visible, setVisible] = useState(true);

  return (
    <>
    <motion.div
    variants={variants}
    animate={ visible ? 'visible' : 'hidden'}
    transition={{ duration: 0.3 }}
     className="fixed w-3/4 sm:w-1/2 md:w-64 lg:w-80 h-screen border-r overflow-auto border-r-gray-400 shadow-lg bg-gray-200 flex items-center justify-center">
      <p className="font-bold text-2xl">
        This is a sidebar that fades
      </p>
    </motion.div>
    <button
    onClick={() => setVisible(!visible)}
    className="border p-2 px-5 mt-10 ml-4 sm:ml-10 relative md:ml-20 rounded bg-black text-white shadow-lg"
    >Sidebar</button>
    </>
  )
}

export default Sidebar