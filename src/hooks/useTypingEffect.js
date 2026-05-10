import { useEffect, useState } from 'react';

export function useTypingEffect(words, speed = 90, pause = 1400) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const timeout = setTimeout(
      () => {
        if (deleting) {
          setText(current.substring(0, text.length - 1));
          if (text.length === 0) {
            setDeleting(false);
            setIndex((i) => i + 1);
          }
        } else {
          setText(current.substring(0, text.length + 1));
          if (text.length === current.length) {
            setTimeout(() => setDeleting(true), pause);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}
