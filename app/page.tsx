'use client';

import { Navigation } from '@/components/feeble/Navigation';
import { HeroSection } from '@/components/feeble/HeroSection';
import Image from 'next/image';
import BirdLeft from '@/public/birdLeft.png';
import BirdRight from '@/public/birdRight.png';
import ArrowDown from '@/public/arrowDown.png';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FeeblePage() {
  const [windowWidth, setWindowWidth] = useState(2000);

  useEffect(() => {
    setWindowWidth(window.innerWidth);

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-feeble-primary" />

      <div className="absolute inset-0 bg-white opacity-90" />

      <div className="absolute top-0 left-0">
        <Image
          src="/ellipse.png"
          alt="Ellipse decoration"
          width={800}
          height={600}
          className="w-auto h-auto"
          priority
        />
      </div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 w-full"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Image
          src="/footer.png"
          alt="Footer decoration"
          width={1920}
          height={400}
          className="w-full h-auto object-cover object-bottom"
          priority
        />
      </motion.div>

      <div className="absolute bottom-10 left-0 right-0">
        <Image
          src="/birds.png"
          alt="bird"
          width={1000}
          height={400}
          className="w-full h-auto object-center mx-auto"
          priority
        />
      </div>

      <motion.div
        className="absolute bottom-10 left-0 right-0 opacity-50"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 0.5 }}
        transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
      >
        <Image
          src="/birds.png"
          alt="bird ghost"
          width={1000}
          height={400}
          className="w-full h-auto object-center mx-auto"
          priority
        />
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-0 right-0"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
      >
        <Image
          src="/footerBird2.png"
          alt="Footer bird"
          width={1000}
          height={400}
          className="w-full h-auto object-center mx-auto"
          priority
        />
      </motion.div>

      <motion.div
        className="absolute bottom-64"
        style={{ left: '-200px' }}
        initial={{ x: 0, y: 0, opacity: 0 }}
        animate={{
          x: [0, 0, windowWidth + 600],
          y: [0, 0, -350],
          opacity: [1, 1, 1]
        }}
        transition={{
          duration: 6,
          delay: 1,
          ease: 'easeIn'
        }}
      >
        <Image
          src={BirdLeft}
          alt="Bird flying left"
          width={150}
          height={150}
          className="w-auto h-auto"
          priority
        />
      </motion.div>

      <motion.div
        className="absolute bottom-40"
        style={{ right: '-200px' }}
        initial={{ x: 0, y: 0, opacity: 0 }}
        animate={{
          x: [0, -0, -(windowWidth + 600)],
          y: [0, 0, -350],
          opacity: [1, 1, 1]
        }}
        transition={{
          duration: 6,
          delay: 1,
          ease: 'easeIn'
        }}
      >
        <Image
          src={BirdRight}
          alt="Bird flying right"
          width={150}
          height={150}
          className="w-auto h-auto"
          priority
        />
      </motion.div>

      <div className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer bottom-[2%] md:bottom-[5%]">
        <span className="text-feeble-text-primary text-xs font-medium tracking-wide">
          Scroll to learn more
        </span>
        <div>
          <Image
            src={ArrowDown}
            alt="Arrow-down"
            width={24}
            height={24}
            className="w-auto h-auto"
            priority
          />
        </div>
      </div>

      <div className="relative z-10">
        <Navigation />
        <HeroSection />
      </div>
    </main>
  );
}
