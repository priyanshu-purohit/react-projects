import { useState } from "react";
import { motion } from "framer-motion";



const images = [
    "https://images.unsplash.com/photo-1516905041604-7935af78f572?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1516906571665-49af58989c4e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
    "https://images.unsplash.com/photo-1515704089429-fd06e6668458?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
    "https://images.unsplash.com/photo-1525548002014-e18135d814d7?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];



const Carousel = () => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [showThumbnail, setShowThumbnail] = useState(false);
    const [isHovered, setIsHovered] = useState(false);


    const selectSlide = (index: number) => {
        setCurrentIndex(index);
        setShowThumbnail(true);
    };


    const selectPrev = (index: number) => {
        setCurrentIndex((index - 1 + images.length) % images.length);
    };

    const selectNext = (index: number) => {
        setCurrentIndex((index + 1) % images.length); 
    };

    return (
        <div className="relative w-[50%] rounded-lg overflow-hidden">
            <div
                className={`flex mb-[2rem] transition-opacity duration-300 ${isHovered || showThumbnail ? 'opacity-100' : 'opacity-0'}`}
            >
                {images.map((image, index) => (
                    <div
                        key={index}
                        onClick={() => selectSlide(index)}
                        className={`w-[10rem] h-[5rem] object-cover mt-[2rem] cursor-pointer rounded-lg overflow-hidden border-2 ${currentIndex === index ? 'border-blue-300' : 'border-transparent'}`}
                    >
                        <img
                            className="w-full h-full object-cover"
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                        />
                    </div>
                ))}
            </div>


            <div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="flex"
            >
                <div
                    className="flex"
                >
                    {images.map((image, index) => (
                        <motion.div
                            initial={{ x: '0%'}}
                            animate={{ x: `${-currentIndex * 100}%` }}
                            transition={{ duration: 0.8 }}
                            key={index}
                            className="min-w-full"
                        >
                            <img
                                src={image}
                                alt={`Slide ${index + 1}`}
                                className="w-full"
                            />
                        </motion.div>
                    ))}
                </div>


                <button
                    onClick={() => selectPrev(currentIndex)}
                    className={`absolute text-white left-4 top-3/4 transform -translate-y-1/2 p-2 shadow transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                >
                    &#10094;
                </button>

                <button
                    onClick={() => selectNext(currentIndex)}
                    className={`absolute text-white right-4 top-3/4 transform -translate-y-1/2 p-2 shadow transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    &#10095;
                </button>

            </div>
        </div >
    )
}

export default Carousel