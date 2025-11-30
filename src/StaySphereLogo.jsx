export default function StaySphereLogo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="60"
        cy="60"
        r="36"
        stroke="#06b6d4"
        strokeWidth="6"
        fill="none"
      />

      <rect x="42" y="52" width="36" height="24" rx="3" fill="#0f172a" />

      <path
        d="M42 52 L60 38 L78 52"
        fill="#06b6d4"
      />
    </svg>
  );
}
