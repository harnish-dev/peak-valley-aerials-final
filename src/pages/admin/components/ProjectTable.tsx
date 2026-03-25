import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, ExternalLink, Plus, Copy, Check, RefreshCw, AlertTriangle, LogOut, Mail } from 'lucide-react';
import { openGmailCompose } from '@/lib/gmailCompose';
import { ProjectConfig } from '@/hooks/useProjectStorage';
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';

interface ProjectTableProps {
  projects: ProjectConfig[];
  error?: string | null;
  onEdit: (project: ProjectConfig) => void;
  onDelete: (project: ProjectConfig) => void;
  onCreate: () => void;
  onRetry?: () => void;
}

const ProjectTable = ({ projects, error, onEdit, onDelete, onCreate, onRetry }: ProjectTableProps) => {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [statusMap, setStatusMap] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  // Fetch latest notification per project to determine approval status
  useEffect(() => {
    const fetchStatuses = async () => {
      if (projects.length === 0) return;
      const projectIds = projects.map(p => p.id);
      const { data } = await supabase
        .from('notifications')
        .select('project_id, type, created_at')
        .in('project_id', projectIds)
        .order('created_at', { ascending: false });
      
      if (data && data.length > 0) {
        const map: Record<string, string> = {};
        for (const row of data) {
          if (row.project_id && !map[row.project_id]) {
            map[row.project_id] = row.type;
          }
        }
        setStatusMap(map);
      }
    };
    fetchStatuses();
  }, [projects]);

  const handleCopyLink = async (slug: string) => {
    const url = `${window.location.origin}/client/${slug}`;
    await navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const handleSignOutAndBack = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const getStatusBadge = (projectId: string) => {
    const status = statusMap[projectId];
    if (!status) {
      return <Badge variant="outline" className="text-xs text-muted-foreground">Pending Review</Badge>;
    }
    if (status === 'approval') {
      return <Badge className="text-xs bg-green-600 text-white border-none">Approved</Badge>;
    }
    if (status === 'revision') {
      return <Badge className="text-xs bg-amber-500 text-white border-none">Revision Requested</Badge>;
    }
    return <Badge variant="outline" className="text-xs">{status}</Badge>;
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Client Projects</CardTitle>
        <div className="flex items-center gap-2">
          {onRetry && (
            <Button onClick={onRetry} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          )}
          <Button onClick={onCreate} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="mb-4 flex items-center gap-3 rounded-md border border-yellow-500/40 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-700 dark:text-yellow-300">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <span className="flex-1">{error}</span>
            <Button variant="outline" size="sm" onClick={handleSignOutAndBack} className="shrink-0">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out &amp; Back In
            </Button>
          </div>
        )}

        {projects.length === 0 && !error ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="mb-4">No projects yet. Create your first project to get started.</p>
            <Button onClick={onCreate}>
              <Plus className="h-4 w-4 mr-2" />
              Create Project
            </Button>
          </div>
        ) : projects.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>URL</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{project.name}</p>
                        {project.projectType && (
                          <Badge variant="secondary" className="text-xs mt-1">
                            {project.projectType}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {project.client || '-'}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(project.id)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <code className="text-xs bg-muted px-2 py-1 rounded">
                          /client/{project.slug}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0"
                          onClick={() => handleCopyLink(project.slug)}
                        >
                          {copiedSlug === project.slug ? (
                            <Check className="h-3.5 w-3.5 text-green-500" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </Button>
                        <a
                          href={`/client/${project.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {project.allowedEmails && project.allowedEmails.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            title="Send email to client"
                            onClick={() => openGmailCompose({
                              to: project.allowedEmails!,
                              projectName: project.name,
                              description: project.description,
                              portalUrl: `${window.location.origin}/client/${project.slug}`,
                            })}
                          >
                            <Mail className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(project)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => onDelete(project)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
};

export default ProjectTable;
