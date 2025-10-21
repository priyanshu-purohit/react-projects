import { motion } from "framer-motion"

const AnimatedCard = () => {
    return (
        
            <motion.div 
            initial={{ scale: 0.8, rotate: 0}}
            whileHover={{ scale: 0.9, rotate: 2}}
            drag
            dragConstraints={{
                top: 40,
                left: -40,
                bottom: -40,
                right: 40,
            }}
            dragElastic={0.002}
            transition={{ type: "spring", stiffness: 300}}
            className="w-[40%] h-[50%] bg-white rounded-2xl"
            >
                <img 
                className="object-cover rounded-t-2xl"
                src='https://images.unsplash.com/photo-1728408828574-70a460530093?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' 
                alt="Image Title"/>


                <div className="p-5">
                    <p className="font-semibold text-gray-500 mb-7 mt-11">This is to show animations of framer motion.</p>
                    <button className="border rounded p-2 px-4 m-2 text-white bg-teal-400 hover:bg-teal-500">Learn more</button>
                </div>


            </motion.div>
        
    )
}

export default AnimatedCard