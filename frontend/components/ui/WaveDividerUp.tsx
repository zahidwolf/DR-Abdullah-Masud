export default function WaveDividerUp({ fill = '#0f1f1a' }: { fill?: string }) {
  return (
    <div className="relative w-full h-20 -mb-px overflow-hidden pointer-events-none" aria-hidden>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute top-0 w-full h-full"
      >
        <path
          d="M0,48 C180,16 360,64 540,32 C720,0 900,64 1080,40 C1260,16 1380,32 1440,48 L1440,0 L0,0 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
