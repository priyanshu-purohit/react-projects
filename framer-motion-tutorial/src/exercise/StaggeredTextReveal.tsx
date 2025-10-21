import { motion } from "framer-motion";

const text = "Hello World";

const staggerChildVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
}


const StaggeredTextReveal = () => {


    return (
        <div className='w-screen h-screen bg-gray-800 flex items-center justify-center'>

            <motion.div
            initial='hidden'
            animate='visible'
            variants={{
                hidden: { opacity: 0 },
                visible:{ 
                    opacity: 1 ,
                    transition: {
                    staggerChildren: 0.5,
                },
            },
            }}
            >
                {
                    text.split('').map((alpha, index) => (
                        <motion.span
                            variants={staggerChildVariants}
                            key={index}
                            className="text-white font-bold text-5xl shadow-lg shadow-white"
                        >
                            {alpha}
                        </motion.span>
                    ))
                }
            </motion.div>
        </div>
    )
}

export default StaggeredTextReveal