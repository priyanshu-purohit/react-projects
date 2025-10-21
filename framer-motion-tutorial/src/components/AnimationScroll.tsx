import { motion, useScroll, useTransform } from "framer-motion"

const AnimationScroll = () => {

    const { scrollY } = useScroll();
    const scale = useTransform(scrollY, [0, 700], [1, 0.2]);
    const borderRadius = useTransform(scrollY, [0, 700], [1, 50]);
    const opacity = useTransform(scrollY, [0, 700], [1, 0]);


  return (
    <div className="relative h-[200vh] overflow-hidden bg-black">
        <motion.img 
        style={{ scale, borderRadius, opacity}}
        src="https://images.unsplash.com/photo-1728408828574-70a460530093?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Background"
        className="absolute inset-0 rounded-lg w-full object-cover"
        />
    </div>
  )
}

export default AnimationScroll