import styles from "./card.module.css";

export default function card({
  children,
  subtitle,
  props,
}: {
  children?: React.ReactNode;
  subtitle?: React.ReactNode;
  props?: React.HTMLAttributes<HTMLElement>;
}) {
  const { className = "", ...rest } = props ?? {};
  return (
    <main className={`${styles.card} ${className}`} {...rest}>
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
      {children}
    </main>
  );
}

function Subtitle({ children }: { children?: React.ReactNode }) {
  return <h4 className={styles.subtitle}>{children}</h4>;
}
