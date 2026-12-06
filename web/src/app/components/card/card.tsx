import styles from "./card.module.css";

export default function card({
  children,
  subtitle,
}: {
  children?: React.ReactNode;
  subtitle?: React.ReactNode;
}) {
  return (
    <main className={styles.card}>
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
      {children}
    </main>
  );
}

function Subtitle({ children }: { children?: React.ReactNode }) {
  return <h4 className={styles.subtitle}>{children}</h4>;
}
