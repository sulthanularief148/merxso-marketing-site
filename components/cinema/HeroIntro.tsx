export default function HeroIntro({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div className="rise-in" style={{ ['--d' as string]: `${delay}s` }}>
      {children}
    </div>
  );
}
