import { motion, useScroll, useTransform } from "framer-motion"
import { cards } from "../utils/data"
import Card from "./Card"
import { useRef } from "react"





const ScrollCarousel = () => {

    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const x = useTransform(scrollYProgress, [0, 1], ['1%', '-100%']);


  return (
    <section className="bg-gray-950 h-[300vh] relative">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
        ref={targetRef}
        style={{ x }}
        className="flex gap-4"
        >
            {
                cards.map((card, index) => (
                    <Card card={card.url} index={index} />
                ))
            }
        </motion.div>
        </div>
    </section>
  )
}

export default ScrollCarousel