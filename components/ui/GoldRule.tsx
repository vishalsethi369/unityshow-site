interface Props {
  center?: boolean;
  className?: string;
}

export default function GoldRule({ center = false, className = "" }: Props) {
  return (
    <div
      className={`gold-rule ${center ? "gold-rule-center" : ""} ${className}`}
    />
  );
}
