import { useState } from "react"
import CardNav from "./CardNav"
import { motion } from "framer-motion"


const menuVariants = {
    hidden: { height: "5.3rem" },
    visible: { height: "34rem", transition: { duration: 0.3 }},
};

const expandRowVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: any) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.6 },
    }),
}

const StickyNav = () => {


  return (
    <div className="bg-gray-950 min-h-screen">


        <motion.div
        initial='hidden'
        whileHover='visible'
        variants={menuVariants}
        className="fixed top-0 w-full p-8 bg-white rounded-lg shadow-lg"
        >
            <div className="flex flex-col">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                        <div className="font-semibold text-xl">Navigation Bar</div>
                    </div>
                    <div className="flex items-center gap-x-4">
                        <a href="#" className="font-light text-black">
                            Products
                        </a>
                        <a href="#" className="font-light text-black">
                            Use Cases
                        </a>
                        <a href="#" className="font-light text-black">
                            Resources
                        </a>
                        <a href="#" className="font-light text-black">
                            Pricing
                        </a>
                    </div>
                    <div>
                        <a href="#" className="text-black font-light">
                            Join
                        </a>
                    </div>
                </div>

                <motion.div
                variants={expandRowVariants}
                className="flex flex-col py-6"
                >
                    <span className="block w-full h-px bg-gray-300"></span>
                    <motion.div
                    variants={expandRowVariants}
                    custom={1}
                    className="mt-4 flex gap-8 items-center"
                    >
                        <span className="border rounded-2xl px-2">Apple</span>
                        <p className="font-semibold">Macbook Pro</p>
                    </motion.div>
                    <motion.div
                    variants={expandRowVariants}
                    className="flex flex-row gap-5"
                    >
                        <CardNav 
                        image="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        title="My Amazing Card"
                        description="This is some random text"
                        />
                        <CardNav 
                        image="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        title="My Amazing Card"
                        description="This is some random text"
                        />
                        <CardNav 
                        image="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        title="My Amazing Card"
                        description="This is some random text"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>



    </div>
  )
}

export default StickyNav