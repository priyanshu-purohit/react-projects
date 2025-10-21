import { motion } from "framer-motion"


const AnimatedCard2 = () => {
    return (
        <div>
            <div className="flex justify-center items-start mt-[20rem]">
                <div className="h-[200vh] w-full flex justify-center items-center bg-black">
                    <motion.div
                    initial={{ opacity: 0, scale: 1}}
                    whileInView={{
                        opacity: 1,
                        scale: 1.5,
                    }}
                    transition={{ duration: 0.5}}
                    className="bg-white rounded-lg p-6 shadow-lg text-center"
                    >
                        <h2
                            className="font-bold text-2xl mb-2 text-black"
                        >
                            Amazing Card
                        </h2>
                        <p
                        className="text-gray-600"
                        >
                            This card animates beautifully into view!
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default AnimatedCard2