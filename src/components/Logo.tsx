export function LogoMark({ id }: { id: string }) {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B7F36B" />
          <stop offset=".5" stopColor="#43C98B" />
          <stop offset="1" stopColor="#B45C68" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="9" fill="#1D1D1D" />
      <path d="M20 7l10 3.8v8c0 7-4.4 12.6-10 14.8-5.6-2.2-10-7.8-10-14.8v-8L20 7z" fill="none" stroke={`url(#${id})`} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M15 19.5l3.4 3.4 6.6-7.4" fill="none" stroke="#F5F5F5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BrandName() {
  return (
    <span className="brand-name">
      Cyber<em>DarkRoom</em>
    </span>
  );
}
