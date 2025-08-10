'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const defaultVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

const defaultViewOptions = { margin: '0px 0px -150px 0px' };

const defaultTransition = {
  type: 'spring',
  stiffness: 60,
  damping: 18,
  mass: 0.8,
};

export function InView({
  children,
  variants = defaultVariants,
  transition = defaultTransition,
  viewOptions = defaultViewOptions,
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewOptions);

  const renderContent = () => {
    if (typeof children === 'string' && children.includes('<br')) {
      return (
        <span
          className={className}
          dangerouslySetInnerHTML={{ __html: children }}
        />
      );
    }
    return children;
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={transition}
    >
      {renderContent()}
    </motion.div>
  );
}
