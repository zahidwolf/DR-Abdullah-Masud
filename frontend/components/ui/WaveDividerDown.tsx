export default function WaveDividerDown({ fill = '#ffffff' }: { fill?: string }) {
  return (
    <div className="relative w-full h-20 -mt-px overflow-hidden pointer-events-none" aria-hidden>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full h-full"
      >
        <path
          d="M0,32 C360,80 720,0 1080,32 C1260,48 1380,64 1440,48 L1440,80 L0,80 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
