import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, Check, CheckCheck, Trash2, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface Notification {
  id: string;
  project_id: string | null;
  type: string;
  message: string;
  client_email: string | null;
  read: boolean;
  created_at: string;
}

const typeLabels: Record<string, { label: string; color: string }> = {
  approval: { label: 'Approval', color: 'bg-green-500/10 text-green-700 border-green-200' },
  revision: { label: 'Revision', color: 'bg-yellow-500/10 text-yellow-700 border-yellow-200' },
  project_created: { label: 'New Project', color: 'bg-blue-500/10 text-blue-700 border-blue-200' },
};

const NotificationsManager = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Notification[]>([]);
  const [deleting, setDeleting] = useState<Notification | null>(null);

  const fetchItems = useCallback(async () => {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      toast({ title: 'Failed to load notifications', description: error.message, variant: 'destructive' });
      return;
    }
    if (data) setItems(data as unknown as Notification[]);
  }, [toast]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const markRead = async (id: string) => {
    const { error } = await supabase.from('notifications').update({ read: true }).eq('id', id);
    if (error) {
      toast({ title: 'Failed to update', description: error.message, variant: 'destructive' });
      return;
    }
    fetchItems();
  };

  const markAllRead = async () => {
    const unread = items.filter(i => !i.read);
    if (unread.length === 0) return;
    const { error } = await supabase.from('notifications').update({ read: true }).in('id', unread.map(i => i.id));
    if (error) {
      toast({ title: 'Failed to update', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'All marked as read' });
    fetchItems();
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    const { error } = await supabase.from('notifications').delete().eq('id', deleting.id);
    if (error) {
      toast({ title: 'Failed to delete', description: error.message, variant: 'destructive' });
      setDeleting(null);
      return;
    }
    toast({ title: 'Notification deleted', variant: 'destructive' });
    setDeleting(null);
    fetchItems();
  };

  const unreadCount = items.filter(i => !i.read).length;

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-3">
            <Bell className="h-5 w-5" />
            Notifications
            {unreadCount > 0 && <Badge variant="destructive" className="text-xs">{unreadCount} unread</Badge>}
          </CardTitle>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllRead}>
                <CheckCheck className="h-4 w-4 mr-1" />
                Mark all read
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={fetchItems}><RefreshCw className="h-4 w-4" /></Button>
          </div>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Bell className="h-8 w-8 mx-auto mb-3 opacity-50" />
              <p>No notifications yet.</p>
              <p className="text-xs mt-1">Notifications appear when clients interact with project portals.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {items.map(item => {
                const typeInfo = typeLabels[item.type] || { label: item.type, color: '' };
                return (
                  <div
                    key={item.id}
                    className={`flex items-start justify-between gap-4 p-4 rounded-lg transition-colors ${
                      item.read ? 'bg-muted/20' : 'bg-blue-50/50 border border-blue-100'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className={`text-xs ${typeInfo.color}`}>{typeInfo.label}</Badge>
                        {!item.read && <span className="w-2 h-2 rounded-full bg-blue-500" />}
                      </div>
                      <p className="text-sm">{item.message}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span>{new Date(item.created_at).toLocaleString()}</span>
                        {item.client_email && <span>from {item.client_email}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {!item.read && (
                        <Button variant="ghost" size="sm" onClick={() => markRead(item.id)} title="Mark read">
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => setDeleting(item)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleting} onOpenChange={() => setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Notification</AlertDialogTitle>
            <AlertDialogDescription>Are you sure you want to delete this notification?</AlertDialogDescription>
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

export default NotificationsManager;
