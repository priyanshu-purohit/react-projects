import { useState } from "react";
import { motion } from "framer-motion";


const steps = [
    { title: "Step 1", description: "This is the first step." },
    { title: "Step 2", description: "This is the second step." },
    { title: "Step 3", description: "This is the third step." },
    { title: "Step 4", description: "This is the final step." },
];




const ProgressStep = () => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isChecked, setIsChecked] = useState(true);


    const goToPrev = (index: number) => {
        setCurrentIndex((index - 1 + steps.length) % steps.length)
    }


    const goToNext = (index: number) => {
        setCurrentIndex((index + 1) % steps.length)
    }

    return (
        <div className="h-screen flex flex-col items-center mt-[10rem] gap-5">
            <div className="relative flex justify-between gap-[9rem]">

                {/* Need To Add More */}
                <motion.div
                animate={{ width: 190 * currentIndex }}
                transition={{ duration: 0.2 }}
                className="absolute border-2 top-5 left-4 border-blue-500"
                />
                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className={`border-3 border-gray-300 h-10 w-10 z-10 rounded-full ${currentIndex >= index ? 'bg-blue-500' : 'bg-white'} flex items-center justify-center`} >
                            {currentIndex >= index ? '✅' : ''}
                        </div>
                        <p className="mt-2 ">
                            {step.title}
                        </p>
                    </div>
                ))}
            </div>
            <motion.div
            key={currentIndex}
            variants={{
                visible: {opacity: [0, 1], y: [50, 0]},
            }}
            animate='visible'
            transition={{ duration: 0.2, ease: "easeIn" }}
            className="border border-gray-500 w-[40rem] h-[10rem] rounded-2xl bg-gray-900 flex justify-center"
            >

                <div
                className="mt-5 flex flex-col items-center space-y-3"
                >
                    <p className="font-bold text-2xl">{steps[currentIndex].title}</p>
                    <p className="text-gray-300">{steps[currentIndex].description}</p>
                </div>

            </motion.div>
            <div className="flex gap-5">
                <button
                    disabled={ currentIndex === 0 }
                    onClick={() => goToPrev(currentIndex)}
                    className={`bg-blue-500 rounded p-2 px-3 ${currentIndex === 0 ? 'opacity-50' : ''}`}
                >
                    Previous
                </button>
                <button
                    disabled={ currentIndex + 1 === steps.length }
                    onClick={() => goToNext(currentIndex)}
                    className={`bg-blue-500 rounded p-2 px-3 ${ currentIndex + 1 === steps.length ? 'opacity-50' : ''}`}
                >
                    Next
                </button>
            </div>



        </div>
    )
}

export default ProgressStep