import { motion } from "framer-motion";


const images = [
  {
    src: "https://images.unsplash.com/photo-1446034295857-c39f8844fad4?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Caption for Image 1",
  },
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Caption for Image 2",
  },
  {
    src: "https://images.unsplash.com/photo-1559666126-84f389727b9a?q=80&w=3877&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Caption for Image 3",
  },
];

const ImageGalley = () => {
  return (
    <div className="w-full flex flex-wrap items-center justify-center">
        {
            images.map((image, index) => (
                <motion.div 
                initial={{scale: 1}}
                whileHover={{scale: 1.05}}
                key={index} 
                className="rounded relative m-[1rem] w-64 h-40 overflow-hidden"
                >
                    <img 
                    className="rounded w-full h-full object-cover"
                    src={image.src} 
                    alt={image.caption} 
                    />

                    <motion.div 
                    whileHover={{opacity: 0.5}}
                    className="absolute inset-0 flex items-center justify-center text-white bg-black opacity-0 hover:opacity-70 cursor-pointer transition-opacity duration-300"
                    >
                      <p className="text-lg">{image.caption}</p>
                    </motion.div>

                </motion.div>
            ))
        }
    </div>

   

  )
}

export default ImageGalley