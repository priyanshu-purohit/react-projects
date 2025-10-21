import { useState } from "react"
import { motion } from "framer-motion";


const galleryImages = [
  "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1490682143684-14369e18dce8?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1445964047600-cdbdb873673d?q=80&w=3784&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const parentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
      staggerDirection: 1,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}



const AnimatedGallery = () => {
  const [showImages, setShowImages] = useState(false);

  const handleClick = () => {
    setShowImages(!showImages);
  };



  return (
    <div>
      <button
        onClick={handleClick}
        className="bg-yellow-300 p-4 font-bold rounded-lg mb-[2rem]"
      >
        {showImages ? 'Hide Images' : 'Show Images'}
      </button>

      <motion.div
        variants={parentVariants}
        initial='hidden'
        animate={showImages ? 'visible' : 'hidden'}
        className="flex flex-wrap justify-center gap-4">
        {galleryImages.map((image, index) => (
          <motion.img
            variants={childVariants}
            className="w-full max-w-[300px] h-40 rounded object-cover"
            src={image}
            alt={`Gallery image ${index + 1}`}
          />
        ))}
      </motion.div>



    </div>
  )
}

export default AnimatedGallery