export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} EL-HUSSEIN MUSTAFA. All rights
          reserved.
        </p>
        <p className="text-xs text-muted/50">
          Financial Data Analyst | BI &amp; Business Analytics
        </p>
      </div>
    </footer>
  );
}
