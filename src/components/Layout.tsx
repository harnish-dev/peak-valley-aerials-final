import { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import ChatWidget from './ChatWidget';

interface LayoutProps {
  children: ReactNode;
  transparentNav?: boolean;
}

const Layout = ({ children, transparentNav = false }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation transparent={transparentNav} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Layout;