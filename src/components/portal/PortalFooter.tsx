import pvaLogo from '@/assets/pva-logo.png';

const PortalFooter = () => {
  return (
    <footer className="py-6 border-t border-border bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-muted-foreground">
          <span>Powered by</span>
          <a
            href="https://peakvalleyaerials.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img
              src={pvaLogo}
              alt="Peak Valley Aerials"
              className="h-8 w-auto"
            />
            <span className="font-semibold text-foreground">
              Peak Valley Aerials
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default PortalFooter;
