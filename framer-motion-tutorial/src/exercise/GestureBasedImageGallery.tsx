import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1507936580189-3816b4abf640?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1448518340475-e3c680e9b4be?q=80&w=3200&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const GestureBasedImageGallery = () => {

    const [index, setIndex] = useState(0);

    const handleDrag = (_: any, info: PanInfo) => {
        if(info.offset.x < -20 ){
            setIndex((prev) => (prev - 1 + images.length) % images.length );
        }
        else if( info.offset.x > 20){
            setIndex((prev) => (prev + 1) % images.length );
        }
    };


  return (

    <AnimatePresence> 
    <div className='w-screen h-screen bg-gray-800 flex items-center justify-center'>

        <div className="flex flex-row">
            
                <motion.img
                drag='x'
                dragConstraints={{
                    top: 0,
                    bottom: 0,
                    left: -20,
                    right: 20,
                }}
                onDragEnd={handleDrag}
                animate={{ opacity: [0, 1] }}
                transition={{ duration: 1 }}
                className="w-full h-50 object-cover p-2 rounded-2xl"
                src={images[index]}
                alt={`Image no. ${index}`}
                />
           
        </div>

    </div>
    </AnimatePresence>
  )
}

export default GestureBasedImageGallery