export default function TsunovaMark({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="11" fill="#6658D6" />
      <path d="M8 11h20v5h-7.5v16h-5V16H8v-5Z" fill="white" />
      <path
        d="m31 7 .9 2.6 2.6.9-2.6.9L31 14l-.9-2.6-2.6-.9 2.6-.9L31 7Z"
        fill="#D9F3FF"
      />
    </svg>
  );
}
