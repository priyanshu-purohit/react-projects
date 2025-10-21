import { useState } from 'react'
import { motion } from 'framer-motion';

const DynamicList = () => {

    const itemVariants = {
        initial: { opactity: 0.2, y: 10 },
        visible: { opacity: 1, y: 0 },
    }

    const [list, setList] = useState<string[]>([]);

    const add = () => {
        setList((prev) =>
            [...prev, "New Item"]
        );
    }

    return (
        <div className='w-screen h-screen bg-gray-800 flex flex-col items-center justify-center'>
            <div className='h-[500px] w-[500px] flex flex-col gap-5'>
                <div className='space-y-2'>
                    <button
                        onClick={add}
                        className='border rounded p-4 w-full font-bold text-5xl bg-amber-100'
                    >
                        Add
                    </button>

                    <h1 className='text-5xl font-bold text-white'>List:-</h1>
                </div>

                <div className='flex-1 overflow-y-auto'>
                    {list.map((item, index) => (
                        <motion.div
                            variants={itemVariants}
                            initial='initial'
                            animate='visible'
                            transition={{ duration: 0.4 }}
                            className='bg-white text-xl text text-gray-500 p-4 rounded-lg mt-5'
                            key={index}
                        >
                            {item}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DynamicList