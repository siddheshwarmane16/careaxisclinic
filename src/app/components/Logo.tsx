export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg 
      width="40" 
      height="40" 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Medical Cross */}
      <path d="M20 4V14M15 9H25" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      {/* Leaf/Caduceus Symbol */}
      <path d="M20 14C18 16 10 18 10 24C10 30 18 32 20 36C22 32 30 30 30 24C30 18 22 16 20 14Z" stroke="currentColor" strokeWidth="2" fill="none"/>
      <path d="M20 20C17 22 13 25 13 29C13 33 20 36 20 36C20 36 27 33 27 29C27 25 23 22 20 20Z" fill="currentColor" fillOpacity="0.2"/>
      {/* Central Stem */}
      <path d="M20 14V36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
