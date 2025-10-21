import { useState } from "react";
import { motion } from "framer-motion";

const Accordion = () => {

    const titles = [
        { title: 'Title 1', content: 'This is title 1' },
        { title: 'Title 2', content: 'This is title 2' },
        { title: 'Title 3', content: 'This is title 3' },
        { title: 'Title 4', content: 'This is title 4' },
    ];


    const [openIndex, setopenIndex] = useState(null);


    const toggle = (index: any) => {
        setopenIndex(openIndex === index ? null : index);
    }

    return (
        <div className="h-screen bg-black flex items-center justify-center space-y-2">
            <div className="border p-4 bg-white rounded-3xl w-full max-w-xl">
                {
                    titles.map((obj, index) => (
                        <div
                            className="m-4"
                            key={index}
                        >
                            <button
                                className="w-full text-left p-2 bg-gray-300 rounded focus:outline-none"
                                onClick={() => toggle(index)}
                            >
                                {obj.title}
                            </button>


                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: openIndex === index ? 'auto' : 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden mt-2"
                            >
                                <div
                                    className="p-2 bg-gray-200 rounded"
                                >
                                    {obj.content}
                                </div>
                            </motion.div>
                        </div>
                    ))
                }
            </div>

        </div>
    )
}

export default Accordion