import { useEffect, useRef, useState } from "react";
import type { StatisticData } from "../../types/StatisticData ";

interface CounterCardProps {
  stat: StatisticData;
  isVisible: boolean;
}


const CounterCard = ({ stat, isVisible }:CounterCardProps) => {
   const [count, setCount] = useState(0);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (isVisible && count === 0) {
      startTimeRef.current = null;
      
      const animate = (timestamp: number) => {
        if (!startTimeRef.current) {
          startTimeRef.current = timestamp;
        }
        
        const elapsed = timestamp - startTimeRef.current;
        const duration = 3000; // 3 seconds for easier visibility
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeOut * stat.value);
        
        setCount(currentValue);
        
        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setCount(stat.value);
        }
      };
      
      animationRef.current = requestAnimationFrame(animate);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isVisible, stat.value, count]);
    
   const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };
  return (
   <div className="transform transition-all duration-500 hover:scale-105">
      <div className="text-[64px] font-bold mb-2 font-mono text-green-500 tabular-nums">
        {formatNumber(count)}{stat.suffix}
      </div>
      <div className="text-[20px] font-sans text-gray-700">
        {stat.label}
      </div>
    </div>
  )
}

export default CounterCard