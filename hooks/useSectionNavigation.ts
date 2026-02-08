import { useEffect, useRef } from 'react';

export const useSectionNavigation = () => {
  const currentPositionRef = useRef(0);

  const scrollByOffset = (direction: 'down' | 'up') => {
    const vh = 2.5 * window.innerHeight;
    const offset =  vh; // 100vh
    
    if (direction === 'down') {
      window.scrollBy({
        top: offset,
        behavior: 'smooth'
      });
      currentPositionRef.current += offset;
    } else {
      window.scrollBy({
        top: -offset,
        behavior: 'smooth'
      });
      currentPositionRef.current -= offset;
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if Shift key is pressed along with ArrowDown or ArrowUp
      if (e.shiftKey) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          scrollByOffset('down');
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          scrollByOffset('up');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return { scrollByOffset, currentPosition: currentPositionRef.current };
};