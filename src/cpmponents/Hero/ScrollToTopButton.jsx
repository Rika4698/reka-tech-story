import { useEffect, useState } from "react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
  };

  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <button
      onClick={goToTop}
      title="Go To Top"
      className={`
        ${isVisible ? 'flex' : 'hidden'}
        fixed 
        z-50 
        bottom-8
        right-4 
        md:bottom-24 
        md:right-9 
        p-2 
        md:p-3 
        border-0 
        w-10 
        h-10 
        md:w-12 
        md:h-12 
        rounded 
        shadow-lg 
        bg-gradient-to-bl from-purple-400 to-purple-800 
        hover:bg-purple-700 
        text-white 
        items-center 
        justify-center 
        transition-all 
        duration-300
        hover:scale-110
      `}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 md:w-6 md:h-6 m-auto"
      >
        <path 
          fillRule="evenodd" 
          d="M12 2a1 1 0 0 1 .707.293l7 7a1 1 0 0 1-1.414 1.414L13 5.414V21a1 1 0 1 1-2 0V5.414L5.707 10.707a1 1 0 0 1-1.414-1.414l7-7A1 1 0 0 1 12 2z"
          clipRule="evenodd"
        />
      </svg>
      <span className="sr-only">Go to top</span>
    </button>
  );
};

export default ScrollToTopButton;
