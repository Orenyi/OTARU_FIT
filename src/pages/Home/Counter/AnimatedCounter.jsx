import React from 'react'
import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

const AnimatedCounter = ({ value, duration = 2.0, suffix = "", }) => {

    const ref = useRef(null)
    const isInView = useInView(ref, { once: true})
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!isInView) return;

        const controls = animate(0, value, {
            duration,
            ease: "easeOut",
            onUpdate(latest) {
                setCount(Math.floor(latest))
            },
        });

        return () => controls.stop();
    }, [isInView, value, duration]);


  return (
    <span
      ref={ref}
      className="text-[70px] lg:text-[100px] font-bold font-heading tracking-wider bg-transparent"
    >
      {count}
      {suffix}
    </span>
  );
}

export default AnimatedCounter