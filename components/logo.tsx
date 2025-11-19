import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

// Logo configuration - UPDATE THESE PATHS TO YOUR LOGO FILES
const logoConfig = {
  light: "/assets/logo-light.svg", // Logo for light mode (dark logo on light background)
  dark: "/assets/logo-dark.svg",   // Logo for dark mode (light logo on dark background)
  light2: "/assets/logo2-lightmode.svg", // Second logo for light mode
  dark2: "/assets/logo2-darkmode.svg",   // Second logo for dark mode
  alt: "Recruit Realities Logo",
  alt2: "Partner Logo",
  defaultWidth: 200,  // Reduced from 480
  defaultHeight: 100, // Reduced from 240
};

export function Logo({ 
  className = "", 
  width = logoConfig.defaultWidth, 
  height = logoConfig.defaultHeight,
  priority = false 
}: LogoProps) {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return a placeholder during SSR to avoid hydration mismatch
    return (
      <div 
        className={`${className} animate-pulse bg-slate-3 rounded`}
        style={{ width, height }}
      />
    );
  }

  // Determine which logos to show based on theme
  const logoSrc = resolvedTheme === 'dark' ? logoConfig.dark : logoConfig.light;
  const logo2Src = resolvedTheme === 'dark' ? logoConfig.dark2 : logoConfig.light2;

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <Image
        src={logoSrc}
        alt={logoConfig.alt}
        width={width}
        height={height}
        priority={priority}
        className="w-auto h-auto object-contain"
        style={{ maxWidth: width, maxHeight: height }}
      />
      <div className="w-px h-8 bg-slate-6 mx-2"></div>
      <Image
        src={logo2Src}
        alt={logoConfig.alt2}
        width={width}
        height={height}
        priority={priority}
        className="w-auto h-auto object-contain"
        style={{ maxWidth: width, maxHeight: height }}
      />
    </div>
  );
}