import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FolderOpen, Image, FileText, MessageSquare, Bell, TrendingUp } from 'lucide-react';

interface Stats {
  totalProjects: number;
  totalPortfolio: number;
  publishedPortfolio: number;
  totalBlogPosts: number;
  publishedBlogPosts: number;
  draftBlogPosts: number;
  totalSubmissions: number;
  newSubmissions: number;
  totalNotifications: number;
  unreadNotifications: number;
}

interface RecentActivity {
  type: 'blog' | 'portfolio' | 'submission' | 'notification';
  title: string;
  date: string;
  status?: string;
}

const DashboardOverview = () => {
  const [stats, setStats] = useState<Stats>({
    totalProjects: 0, totalPortfolio: 0, publishedPortfolio: 0,
    totalBlogPosts: 0, publishedBlogPosts: 0, draftBlogPosts: 0,
    totalSubmissions: 0, newSubmissions: 0,
    totalNotifications: 0, unreadNotifications: 0,
  });
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);

  const fetchStats = useCallback(async () => {
    const [projects, portfolio, blogs, submissions, notifications] = await Promise.all([
      supabase.from('client_projects').select('id', { count: 'exact', head: true }),
      supabase.from('portfolio_projects').select('id, published', { count: 'exact' }),
      supabase.from('blog_posts').select('id, published, title, created_at', { count: 'exact' }),
      supabase.from('contact_submissions').select('id, status, full_name, created_at', { count: 'exact' }),
      supabase.from('notifications').select('id, read, message, created_at', { count: 'exact' }),
    ]);

    const portfolioData = portfolio.data || [];
    const blogData = blogs.data || [];
    const submissionData = submissions.data || [];
    const notifData = notifications.data || [];

    setStats({
      totalProjects: projects.count || 0,
      totalPortfolio: portfolioData.length,
      publishedPortfolio: portfolioData.filter((p: { published?: boolean }) => p.published).length,
      totalBlogPosts: blogData.length,
      publishedBlogPosts: blogData.filter((b: { published?: boolean }) => b.published).length,
      draftBlogPosts: blogData.filter((b: { published?: boolean }) => !b.published).length,
      totalSubmissions: submissionData.length,
      newSubmissions: submissionData.filter((s: { status?: string }) => s.status === 'new').length,
      totalNotifications: notifData.length,
      unreadNotifications: notifData.filter((n: { read?: boolean }) => !n.read).length,
    });

    // Build recent activity
    const activity: RecentActivity[] = [];
    blogData.slice(0, 3).forEach((b: { title?: string; created_at?: string; published?: boolean }) => {
      activity.push({
        type: 'blog',
        title: (b.title as string) || 'Untitled',
        date: b.created_at as string,
        status: b.published ? 'Published' : 'Draft',
      });
    });
    submissionData.slice(0, 3).forEach((s: { full_name?: string; created_at?: string; status?: string }) => {
      activity.push({
        type: 'submission',
        title: `Quote from ${s.full_name}`,
        date: s.created_at as string,
        status: s.status as string,
      });
    });
    notifData.slice(0, 3).forEach((n: { message?: string; created_at?: string; read?: boolean }) => {
      activity.push({
        type: 'notification',
        title: (n.message as string) || '',
        date: n.created_at as string,
        status: n.read ? 'Read' : 'Unread',
      });
    });
    activity.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setRecentActivity(activity.slice(0, 8));
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const statCards = [
    { label: 'Client Projects', value: stats.totalProjects, icon: FolderOpen, color: 'text-blue-600 bg-blue-50' },
    { label: 'Portfolio Items', value: `${stats.publishedPortfolio}/${stats.totalPortfolio}`, sub: 'published', icon: Image, color: 'text-purple-600 bg-purple-50' },
    { label: 'Blog Posts', value: `${stats.publishedBlogPosts}/${stats.totalBlogPosts}`, sub: 'published', icon: FileText, color: 'text-green-600 bg-green-50' },
    { label: 'Quote Requests', value: stats.totalSubmissions, badge: stats.newSubmissions > 0 ? `${stats.newSubmissions} new` : undefined, icon: MessageSquare, color: 'text-orange-600 bg-orange-50' },
    { label: 'Notifications', value: stats.totalNotifications, badge: stats.unreadNotifications > 0 ? `${stats.unreadNotifications} unread` : undefined, icon: Bell, color: 'text-red-600 bg-red-50' },
  ];

  const typeIcons: Record<string, string> = {
    blog: 'Blog',
    portfolio: 'Portfolio',
    submission: 'Quote',
    notification: 'Alert',
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {statCards.map(card => (
          <Card key={card.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold">{card.value}</span>
                    {card.sub && <span className="text-xs text-muted-foreground">{card.sub}</span>}
                  </div>
                  {card.badge && (
                    <Badge variant="destructive" className="mt-2 text-xs">{card.badge}</Badge>
                  )}
                </div>
                <div className={`p-2 rounded-lg ${card.color}`}>
                  <card.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No recent activity.</p>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <Badge variant="outline" className="text-xs shrink-0">{typeIcons[item.type]}</Badge>
                    <span className="text-sm truncate">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {item.status && (
                      <Badge variant="secondary" className="text-xs capitalize">{item.status}</Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-muted/30 rounded-lg">
              <p className="font-medium mb-1">Client Projects</p>
              <p className="text-muted-foreground">Create project portals with Drive links, galleries, and before/after comparisons for your clients.</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <p className="font-medium mb-1">Blog & SEO</p>
              <p className="text-muted-foreground">Write blog posts with SEO metadata, categories, and featured images to drive organic traffic.</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <p className="font-medium mb-1">Quote Requests</p>
              <p className="text-muted-foreground">Track incoming quote requests, update statuses, and add notes for your sales pipeline.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
