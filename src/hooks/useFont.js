import { useEffect, useState } from 'react';
import { FONTS } from '@/constants/fonts.js';

export function useFont() {
  const [currentFont, setCurrentFont] = useState(
    () => FONTS.find((item) => item.value === document.documentElement.dataset.font) ?? FONTS[0],
  );

  const onClickSelectButton = (nameFont) => {
    try {
      localStorage.setItem('font', nameFont.value);
    } catch {
      /* storage unavailable: the font will change, but the changes will not be saved */
    }
    setCurrentFont(nameFont);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-font', currentFont.value);
  }, [currentFont]);

  return { currentFont, onClickSelectButton };
}
