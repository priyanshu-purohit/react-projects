import { motion, useScroll, useSpring, useTransform } from "framer-motion"

const ScrollAnimation = () => {

    const { scrollY } = useScroll();

    const smoothScrollY = useSpring(scrollY, {  //USE CASE WITH USESPRING 
        stiffness: 100,
        damping: 20,
        mass: 0.2,
    })

    const scale = useTransform(smoothScrollY, [0, 700], [1, 1.2]);
    const opacity = useTransform(smoothScrollY, [0, 700], [0, 1]);
    
  return (
    <div className="flex items-center justify-center bg-black h-[300vh]">
      <motion.div
      style={{ scale, opacity }}
      className="w-40 h-70 border rounded-lg bg-blue-500"
      ></motion.div>

      {/* <div className="h-[150vh] w-full"></div> */}
    </div>
  )
}

export default ScrollAnimation