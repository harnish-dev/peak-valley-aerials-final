import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Eye, Trash2, X, Mail, Phone, MapPin, Building2, Layers, DollarSign, FileText, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const DB_TIMEOUT_MS = 30000;
function withTimeout<T>(thenable: PromiseLike<T>, ms: number = 30000): Promise<T> {
  const promise = Promise.resolve(thenable);
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`Operation timed out after ${ms / 1000}s`)), ms)),
  ]);
}
interface ContactSubmission {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  location: string | null;
  budget: string | null;
  project_details: string | null;
  form_source: string | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
}

const statusColors: Record<string, string> = {
  new: 'bg-blue-500/10 text-blue-700 border-blue-200',
  contacted: 'bg-yellow-500/10 text-yellow-700 border-yellow-200',
  quoted: 'bg-purple-500/10 text-purple-700 border-purple-200',
  closed: 'bg-green-500/10 text-green-700 border-green-200',
};

const ContactSubmissionsManager = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<ContactSubmission[]>([]);
  const [viewing, setViewing] = useState<ContactSubmission | null>(null);
  const [deleting, setDeleting] = useState<ContactSubmission | null>(null);
  const [notes, setNotes] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const fetchItems = useCallback(async () => {
    try {
      const { data, error } = await withTimeout(supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false }));
      if (error) {
        toast({ title: 'Failed to load submissions', description: error.message, variant: 'destructive' });
        return;
      }
      if (data) setItems(data as unknown as ContactSubmission[]);
    } catch (err: any) {
      toast({ title: 'Load Error', description: err?.message || 'Connection timeout.', variant: 'destructive' });
    }
  }, [toast]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const updateStatus = async (id: string, status: string) => {
    try {
      const { error } = await withTimeout(supabase.from('contact_submissions').update({ status }).eq('id', id));
      if (error) {
        toast({ title: 'Failed to update status', description: error.message, variant: 'destructive' });
        return;
      }
      toast({ title: `Status updated to ${status}` });
      fetchItems();
      if (viewing?.id === id) setViewing(prev => prev ? { ...prev, status } : null);
    } catch (err: any) {
      toast({ title: 'Timeout', description: err?.message || 'Connection failed', variant: 'destructive' });
    }
  };

  const saveNotes = async () => {
    if (!viewing) return;
    try {
      const { error } = await withTimeout(supabase.from('contact_submissions').update({ admin_notes: notes }).eq('id', viewing.id));
      if (error) {
        toast({ title: 'Failed to save notes', description: error.message, variant: 'destructive' });
        return;
      }
      toast({ title: 'Notes saved' });
      setViewing(prev => prev ? { ...prev, admin_notes: notes } : null);
      fetchItems();
    } catch (err: any) {
      toast({ title: 'Timeout', description: err?.message || 'Connection failed', variant: 'destructive' });
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      const { error } = await withTimeout(supabase.from('contact_submissions').delete().eq('id', deleting.id));
      if (error) {
        toast({ title: 'Failed to delete', description: error.message, variant: 'destructive' });
        setDeleting(null);
        return;
      }
      toast({ title: 'Submission deleted', variant: 'destructive' });
      setDeleting(null);
      if (viewing?.id === deleting.id) setViewing(null);
      fetchItems();
    } catch (err: any) {
      toast({ title: 'Timeout', description: err?.message || 'Connection failed', variant: 'destructive' });
    }
  };

  const openView = (item: ContactSubmission) => {
    setViewing(item);
    setNotes(item.admin_notes || '');
    // Auto-mark as contacted if new
    if (item.status === 'new') {
      updateStatus(item.id, 'contacted');
    }
  };

  const filtered = filterStatus === 'all' ? items : items.filter(i => i.status === filterStatus);
  const newCount = items.filter(i => i.status === 'new').length;

  if (viewing) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setViewing(null)}><X className="h-4 w-4" /></Button>
            Submission from {viewing.full_name}
          </CardTitle>
          <Badge className={statusColors[viewing.status] || ''}>{viewing.status}</Badge>
        </CardHeader>
        <CardContent className="space-y-6 max-w-3xl">
          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <a href={`mailto:${viewing.email}`} className="text-sm font-medium text-primary hover:underline">{viewing.email}</a>
              </div>
            </div>
            {viewing.phone && (
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <a href={`tel:${viewing.phone}`} className="text-sm font-medium text-primary hover:underline">{viewing.phone}</a>
                </div>
              </div>
            )}
            {viewing.company && (
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Company</p>
                  <p className="text-sm font-medium">{viewing.company}</p>
                </div>
              </div>
            )}
            {viewing.location && (
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-sm font-medium">{viewing.location}</p>
                </div>
              </div>
            )}
            {viewing.service && (
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Layers className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Service</p>
                  <p className="text-sm font-medium">{viewing.service}</p>
                </div>
              </div>
            )}
            {viewing.budget && (
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Budget</p>
                  <p className="text-sm font-medium">{viewing.budget}</p>
                </div>
              </div>
            )}
          </div>

          {/* Project Details */}
          {viewing.project_details && (
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <p className="text-xs font-medium text-muted-foreground uppercase">Project Details</p>
              </div>
              <p className="text-sm whitespace-pre-wrap">{viewing.project_details}</p>
            </div>
          )}

          <div className="text-xs text-muted-foreground">
            Submitted {new Date(viewing.created_at).toLocaleString()} via {viewing.form_source || 'Website'}
          </div>

          {/* Status Update */}
          <div className="border-t pt-4 space-y-3">
            <p className="text-sm font-medium">Update Status</p>
            <div className="flex gap-2 flex-wrap">
              {['new', 'contacted', 'quoted', 'closed'].map(s => (
                <Button
                  key={s}
                  size="sm"
                  variant={viewing.status === s ? 'default' : 'outline'}
                  onClick={() => updateStatus(viewing.id, s)}
                  className="capitalize"
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>

          {/* Admin Notes */}
          <div className="border-t pt-4 space-y-3">
            <p className="text-sm font-medium">Admin Notes</p>
            <Textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={3}
              placeholder="Internal notes about this lead..."
            />
            <Button size="sm" onClick={saveNotes}>Save Notes</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-3">
            Quote Requests
            {newCount > 0 && (
              <Badge variant="destructive" className="text-xs">{newCount} new</Badge>
            )}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="quoted">Quoted</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" size="sm" onClick={fetchItems}><RefreshCw className="h-4 w-4" /></Button>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>No submissions {filterStatus !== 'all' ? `with status "${filterStatus}"` : 'yet'}.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map(item => (
                    <TableRow key={item.id} className={item.status === 'new' ? 'bg-blue-50/50' : ''}>
                      <TableCell className="font-medium">{item.full_name}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{item.email}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{item.service || '-'}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{item.budget || '-'}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`capitalize text-xs ${statusColors[item.status] || ''}`}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(item.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openView(item)}><Eye className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => setDeleting(item)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleting} onOpenChange={() => setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Submission</AlertDialogTitle>
            <AlertDialogDescription>Are you sure you want to delete the submission from "{deleting?.full_name}"? This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default ContactSubmissionsManager;
