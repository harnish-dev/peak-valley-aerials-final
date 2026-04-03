import { useState, useEffect, useCallback } from 'react';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useProjectStorage, ProjectConfig } from '@/hooks/useProjectStorage';
import AdminLayout from './components/AdminLayout';
import ProjectTable from './components/ProjectTable';
import ProjectForm from './components/ProjectForm';
import PortfolioManager from './components/PortfolioManager';
import BlogManager from './components/BlogManager';
import ContactSubmissionsManager from './components/ContactSubmissionsManager';
import NotificationsManager from './components/NotificationsManager';
import PageContentManager from './components/PageContentManager';
import DashboardOverview from './components/DashboardOverview';
import { useToast } from '@/hooks/use-toast';
import { useAdminAuthContext } from '@/contexts/AdminAuthContext';
import { openGmailCompose } from '@/lib/gmailCompose';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';

const DASHBOARD_STATE_KEY = 'admin-dashboard-state';

interface DashboardState {
  isCreating: boolean;
  editingProjectId: string | null;
}

function readDashboardState(): DashboardState | null {
  try {
    const raw = localStorage.getItem(DASHBOARD_STATE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const AdminDashboard = () => {
  const { toast } = useToast();
  const { isAuthorized } = useAdminAuthContext();
  const { projects, error: projectsError, createProject, updateProject, deleteProject, refetch } = useProjectStorage({ enabled: isAuthorized });

  const [editingProject, setEditingProject] = useState<ProjectConfig | null>(() => {
    const saved = readDashboardState();
    if (saved?.editingProjectId) {
      return projects.find((p) => p.id === saved.editingProjectId) ?? null;
    }
    return null;
  });
  const [isCreating, setIsCreating] = useState(() => {
    const saved = readDashboardState();
    return saved?.isCreating ?? false;
  });
  const [deletingProject, setDeletingProject] = useState<ProjectConfig | null>(null);

  useEffect(() => {
    if (isCreating) {
      const state: DashboardState = { isCreating: true, editingProjectId: editingProject?.id ?? null };
      localStorage.setItem(DASHBOARD_STATE_KEY, JSON.stringify(state));
    } else {
      localStorage.removeItem(DASHBOARD_STATE_KEY);
    }
  }, [isCreating, editingProject]);

  const clearDashboardState = useCallback(() => { localStorage.removeItem(DASHBOARD_STATE_KEY); }, []);

  const handleCreateProject = () => { setEditingProject(null); setIsCreating(true); };
  const handleEditProject = (project: ProjectConfig) => { setEditingProject(project); setIsCreating(true); };

  const handleSaveProject = async (projectData: Omit<ProjectConfig, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingProject) {
        const result = await updateProject(editingProject.id, projectData);
        if (!result) {
          toast({ title: 'Update failed', description: 'Update returned empty result. Please try again.', variant: 'destructive' });
          return;
        }
        toast({
          title: 'Project updated',
          description: `${projectData.name} has been updated successfully.`,
          action: projectData.allowedEmails?.length ? (
            <Button size="sm" variant="outline" className="gap-1.5" onClick={() => openGmailCompose({
              to: projectData.allowedEmails!,
              projectName: projectData.name,
              description: projectData.description,
              portalUrl: `${window.location.origin}/client/${projectData.slug}`,
            })}>
              <Mail className="h-3.5 w-3.5" /> Email Client
            </Button>
          ) : undefined,
        });
      } else {
        const result = await createProject(projectData);
        if (!result) {
          toast({ title: 'Create failed', description: 'Create returned empty result. Please try again.', variant: 'destructive' });
          return;
        }
        toast({
          title: 'Project created',
          description: `${projectData.name} has been created successfully.`,
          action: projectData.allowedEmails?.length ? (
            <Button size="sm" variant="outline" className="gap-1.5" onClick={() => openGmailCompose({
              to: projectData.allowedEmails!,
              projectName: projectData.name,
              description: projectData.description,
              portalUrl: `${window.location.origin}/client/${projectData.slug}`,
            })}>
              <Mail className="h-3.5 w-3.5" /> Email Client
            </Button>
          ) : undefined,
        });
      }
      setIsCreating(false); setEditingProject(null); clearDashboardState();
    } catch (err: any) {
      toast({ title: 'Save failed', description: err?.message || 'Unknown error occurred. Please try again.', variant: 'destructive' });
    }
  };

  const handleCancelEdit = () => { setIsCreating(false); setEditingProject(null); clearDashboardState(); };
  const handleDeleteProject = (project: ProjectConfig) => { setDeletingProject(project); };

  const confirmDelete = async () => {
    if (deletingProject) {
      await deleteProject(deletingProject.id);
      toast({ title: 'Project deleted', description: `${deletingProject.name} has been deleted.`, variant: 'destructive' });
      setDeletingProject(null);
    }
  };

  return (
    <AdminLayout>
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-6 flex-wrap h-auto gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="clients">Client Projects</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="blog">Blog</TabsTrigger>
          <TabsTrigger value="pages">Page Content</TabsTrigger>
          <TabsTrigger value="submissions">Quote Requests</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <DashboardOverview />
        </TabsContent>

        <TabsContent value="clients">
          {isCreating ? (
            <ProjectForm project={editingProject} onSave={handleSaveProject} onCancel={handleCancelEdit} />
          ) : (
            <ProjectTable
              projects={projects} error={projectsError}
              onEdit={handleEditProject} onDelete={handleDeleteProject}
              onCreate={handleCreateProject} onRetry={refetch}
            />
          )}
        </TabsContent>

        <TabsContent value="portfolio">
          <PortfolioManager />
        </TabsContent>

        <TabsContent value="blog">
          <BlogManager />
        </TabsContent>


        <TabsContent value="pages">
          <PageContentManager />
        </TabsContent>

        <TabsContent value="submissions">
          <ContactSubmissionsManager />
        </TabsContent>

        <TabsContent value="notifications">
          <NotificationsManager />
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deletingProject} onOpenChange={() => setDeletingProject(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deletingProject?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete Project
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
};

export default AdminDashboard;
