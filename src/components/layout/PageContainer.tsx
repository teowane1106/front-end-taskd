interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

// Une largeur maximum et des marges identiques sur toutes les pages.
export default function PageContainer({
  children,
  className = "",
}: PageContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-[clamp(20px,3vw,48px)] ${className}`}>
      {children}
    </div>
  );
}
