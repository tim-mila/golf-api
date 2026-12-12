export default function Page({ children }: { children?: React.ReactNode }) {
  return (
    <main className="flex flex-col justify-center m-8">
      <div className="text-center space-y-2">{children}</div>
    </main>
  );
}
