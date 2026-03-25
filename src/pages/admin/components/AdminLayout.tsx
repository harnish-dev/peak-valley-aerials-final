import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Button } from '@/components/ui/button';
import { LogOut, Home } from 'lucide-react';
import pvaLogo from '@/assets/pva-logo.png';

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const navigate = useNavigate();
  const { adminEmail, signOut } = useAdminAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={pvaLogo} alt="Peak Valley Aerials" className="h-10 w-auto" />
            <div className="hidden sm:block">
              <h1 className="font-semibold text-lg">Admin Panel</h1>
              <p className="text-xs text-muted-foreground">{adminEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="hidden sm:flex"
            >
              <Home className="h-4 w-4 mr-2" />
              View Site
            </Button>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Sign Out</span>
              <span className="sm:hidden">Out</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Welcome message */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Welcome back, {adminEmail?.split('@')[0] || 'Admin'}</h2>
          <p className="text-muted-foreground">Manage your website content and client projects</p>
        </div>

        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
