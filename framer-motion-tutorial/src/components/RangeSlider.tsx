import { useSpring } from "framer-motion"
import { motion } from "framer-motion";


const RangeSlider = () => {

    // const scale = useMotionValue(1); //USEMOTIONVALUE
    const scale = useSpring(1);  //USESPRING

    const handleChange = (e:React.ChangeEvent<HTMLInputElement> ) => {
        scale.set(parseFloat(e.target.value));
    }

    return (
        <div className="flex flex-col items-center">
            <motion.div 
            style={{ scale }}
            className="bg-yellow-300 rounded-full w-30 h-30 mb-10" 
            />
            

            <input 
            type="range"
            min={0.5}
            max={5}
            step={0.01}
            defaultValue={1}
            className="z-5"
            onChange={handleChange}
            />
        </div>
    )
}

export default RangeSlider