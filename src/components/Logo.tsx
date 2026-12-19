export function LogoMark({ id }: { id?: string }) {
  const gid = id || "cdr-logo";
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#BFE6FF" />
          <stop offset=".5" stopColor="#2E9BE6" />
          <stop offset="1" stopColor="#0F6FBE" />
        </linearGradient>
      </defs>
      <path
        d="M20 3.2l13.4 5v9.4c0 8.4-5.4 15.2-13.4 18.6C12 32.8 6.6 26 6.6 17.6V8.2l13.4-5z"
        fill="rgba(46,155,230,0.12)"
        stroke={`url(#${gid})`}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M15.6 19.4l3.2 3.2 5.8-6.4"
        fill="none"
        stroke="#F5F9FF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandName() {
  return (
    <span className="brand-name">
      Cyber<em>Dark</em>Room
    </span>
  );
}
