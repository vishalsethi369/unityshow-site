interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: Props) {
  return (
    <p
      className={`text-gold text-[0.65rem] font-medium tracking-[0.42em] uppercase mb-4 ${className}`}
    >
      {children}
    </p>
  );
}
