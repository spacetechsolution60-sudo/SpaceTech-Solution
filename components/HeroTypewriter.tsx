'use client';

import { useEffect, useState } from 'react';
import { heroWords } from '@/lib/site';

export default function HeroTypewriter() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState(heroWords[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = heroWords[wordIdx];
    const delay = isDeleting ? 55 : displayed === currentWord ? 1850 : 95;

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayed === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && displayed === '') {
        setIsDeleting(false);
        setWordIdx((prev) => (prev + 1) % heroWords.length);
      } else if (isDeleting) {
        setDisplayed(currentWord.slice(0, displayed.length - 1));
      } else {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, isDeleting, wordIdx]);

  return (
    <h1 className="hero-title">
      We build{' '}
      <span className="typewriter-word">{displayed || '\u00A0'}</span>
      <br />
      that move businesses forward.
    </h1>
  );
}
