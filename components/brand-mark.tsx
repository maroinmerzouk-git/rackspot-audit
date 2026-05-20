type Props = {
  size?: number;
};

export function BrandMark({ size = 30 }: Props) {
  return (
    <div
      className="flex items-center justify-center rounded-[7px] bg-teal-400"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 18 18"
        fill="none"
        style={{ width: size * 0.6, height: size * 0.6 }}
        aria-hidden
      >
        <rect x="2" y="2" width="14" height="3" rx="1" fill="#080F1E" />
        <rect x="2" y="7" width="14" height="3" rx="1" fill="#080F1E" />
        <rect x="2" y="12" width="9" height="3" rx="1" fill="#080F1E" />
        <rect x="13" y="13" width="3" height="1.5" rx="0.75" fill="#00C49A" />
      </svg>
    </div>
  );
}

export function Brand({ size = 30 }: Props) {
  return (
    <div className="flex items-center gap-[10px]">
      <BrandMark size={size} />
      <span className="font-bold text-[16px] tracking-[-0.01em]">RackSpot</span>
    </div>
  );
}
