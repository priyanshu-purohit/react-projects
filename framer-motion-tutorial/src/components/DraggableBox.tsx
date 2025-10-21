import { motion, useMotionValue, useTransform } from "framer-motion"



/*useTransform is a Framer Motion hook that lets you create a derived animated value from one or more MotionValues. It works like a “computed value” — reacting to changes in another value and transforming it into something new.
This is extremely useful for:
----Connecting multiple animations
----Creating scroll effects
----Syncing properties like opacity, scale, color, or rotation based on another value*/

const DraggableBox = () => {

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const backgroundColor = useTransform(x, [-100, 100], ["#ff0000", "#00ff00"]);
    

    const scale = useTransform(y, [-100, 0, 100], [0.5, 1, 0.5]);
    const rotate = useTransform(y, [-100, 100], [-270, 270]);


  return (
    <div className="flex items-center justify-center">
        <motion.div
        drag
        dragConstraints={{
            top: -200,
            bottom: 200,
            left: -200,
            right: 200,
        }}
        style={{ x, y, backgroundColor, scale, rotate}}
        className="bg-yellow-300 h-40 w-40 rounded-lg" />
    </div>
  )
}

export default DraggableBox