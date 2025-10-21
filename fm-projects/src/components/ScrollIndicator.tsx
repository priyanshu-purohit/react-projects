import { motion, useScroll, useTransform } from "framer-motion"

const ScrollIndicator = () => {

  const { scrollYProgress } = useScroll();

  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])


  return (
    <div
    className="w-screen h-[120vh] p-4"
    >
        <motion.div
        style={{
            width: lineWidth,
        }}
        className="bg-red-500 h-[5px] fixed top-0 left-0 right-0"
        />
        <div className="mt-[5rem]">
            {
                [...Array(100)].map((_, index) => (
                    <p key={index} className="text-2xl mt-2">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi earum sapiente, nostrum inventore fugit ipsa!</p>
                ))
            }
        </div>

    </div>
  )
}

export default ScrollIndicator