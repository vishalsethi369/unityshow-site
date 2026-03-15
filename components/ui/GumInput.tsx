import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export default function GumInput({ className = "", ...props }: Props) {
  return (
    <input
      className={`gum-input ${className}`}
      {...props}
    />
  );
}
