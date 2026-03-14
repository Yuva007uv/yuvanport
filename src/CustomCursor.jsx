import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './index.css';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  // Mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for positional lag
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Hide default cursor globally
    document.body.style.cursor = 'none';

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e) => {
      // Traverse up to find a data-cursor attribute
      let target = e.target;
      while (target && target !== document.body) {
        if (target.dataset && target.dataset.cursor) {
          setIsHovering(true);
          setCursorText(target.dataset.cursor);
          return;
        }
        target = target.parentElement;
      }
      setIsHovering(false);
      setCursorText('');
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    // Ensure links/buttons still show our custom cursor instead of browser pointer
    const interactables = document.querySelectorAll('a, button, input, textarea');
    interactables.forEach(el => {
      el.style.cursor = 'none';
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      document.body.style.cursor = 'auto';
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="custom-cursor"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        width: isHovering ? '80px' : '15px',
        height: isHovering ? '40px' : '15px',
        borderRadius: isHovering ? '20px' : '50%',
        backgroundColor: isHovering ? '#ffffff' : '#ff3333',
        x: isHovering ? '-50%' : '-50%',
        y: isHovering ? '-50%' : '-50%',
        mixBlendMode: isHovering ? 'normal' : 'difference',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25, mass: 0.5 }}
    >
      <motion.span
        className="custom-cursor-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 1 : 0 }}
        transition={{ delay: isHovering ? 0.1 : 0 }}
      >
        {cursorText}
      </motion.span>
    </motion.div>
  );
}
