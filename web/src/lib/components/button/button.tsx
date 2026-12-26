import Link from "next/link";

const base =
  "inline-flex items-center justify-center rounded-full font-semibold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary:
    "border border-input bg-transparent text-foreground hover:bg-foreground/5",
};

const sizes = {
  md: "px-7 py-3.5 text-base",
  sm: "px-5 py-3 text-[15px]",
};

type Style = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export function buttonStyles({ variant = "primary", size = "md" }: Style = {}) {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export function Button({
  variant,
  size,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & Style) {
  return (
    <button
      className={`${buttonStyles({ variant, size })} ${className}`}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className = "",
  ...props
}: React.ComponentProps<typeof Link> & Style) {
  return (
    <Link
      className={`${buttonStyles({ variant, size })} ${className}`}
      {...props}
    />
  );
}
