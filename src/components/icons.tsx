export function DiamondLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M30 0L60 30L30 60L0 30Z" fill="currentColor" />
    </svg>
  );
}

export function XIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.165-6.756-5.909 6.756h-3.315l7.73-8.835L.424 2.25h6.7l4.675 6.18 5.345-6.18zM17.25 19.41h1.802L6.977 4.05H5.05l12.2 15.36z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 0C5.373 0 0 5.373 0 12c0 6.628 5.373 12 12 12s12-5.372 12-12c0-6.627-5.373-12-12-12zm6.52 9.36c.006.121.006.243.006.365 0 3.717-2.827 8.003-8.003 8.003-1.589 0-3.07-.467-4.318-1.272.22.026.44.041.663.041 1.32 0 2.537-.45 3.501-1.207-1.232-.023-2.275-.836-2.632-1.955.17.033.345.05.523.05.257 0 .506-.035.745-.1-1.288-.26-2.256-1.395-2.256-2.76v-.035c.38.212.817.338 1.289.353-.756-.506-1.254-1.369-1.254-2.346 0-.517.139-1.001.38-1.418 1.387 1.703 3.462 2.82 5.796 2.94-.048-.21-.074-.43-.074-.654 0-1.586 1.287-2.873 2.873-2.873.826 0 1.57.348 2.094.906.654-.128 1.268-.367 1.822-.694-.214.666-.666 1.225-1.252 1.58.58-.07 1.132-.224 1.648-.454-.384.568-.87 1.067-1.426 1.466z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HamburgerIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <rect x="2" y="4" width="20" height="2" />
      <rect x="2" y="11" width="20" height="2" />
      <rect x="2" y="18" width="20" height="2" />
    </svg>
  );
}

export function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M20 0L23.09 16.91L40 20L23.09 23.09L20 40L16.91 23.09L0 20L16.91 16.91Z"
        fill="currentColor"
      />
    </svg>
  );
}
