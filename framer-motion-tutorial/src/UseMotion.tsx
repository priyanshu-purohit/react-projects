import { motion, useMotionValue, useMotionValueEvent } from "framer-motion"

const UseMotion = () => {

    const x = useMotionValue(100);

    useMotionValueEvent(x, "change", (latest) => {
        console.log("x changed to", latest);
    })

  return (
    <div>
        <motion.div
        drag
        dragConstraints = {{
            top: 50,
            left: -50,
            bottom: -50,
            right: 50,
        }}
        style={{ x }}
        className="bg-yellow-300 rounded-full w-30 h-30"
        >

        </motion.div>
    </div>
  )
}

export default UseMotion