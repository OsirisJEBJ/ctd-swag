import { useRef, useEffect, useState } from 'react';

export default function Footer() {
  const yearRef = useRef(new Date().getFullYear());
  const [year, setYear] = useState(null);

  useEffect(() => {
    setYear(yearRef.current);
  }, []);

  return (
    <footer>
      <p>
        Made with ❤️ | &copy; {year}{' '}
        <a href="https://codethedream.org/">CTD </a>
      </p>
    </footer>
  );
}
