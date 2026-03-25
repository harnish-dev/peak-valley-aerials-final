import { Mail, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ContactSupportProps {
  email?: string;
  phone?: string;
  showApprovalButton?: boolean;
  projectTitle?: string;
  projectId?: string;
}

const ContactSupport = ({
  email = 'projects@peakvalleyaerials.com',
  phone,
  showApprovalButton = false,
  projectTitle = 'this project',
  projectId,
}: ContactSupportProps) => {
  const [approved, setApproved] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const insertNotification = async (type: 'approval' | 'revision') => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const clientEmail = session?.user?.email || undefined;
      const message = type === 'approval'
        ? `Client approved "${projectTitle}"`
        : `Client requested revision on "${projectTitle}"`;
      await supabase.from('notifications' as any).insert({
        project_id: projectId || null,
        type,
        message,
        client_email: clientEmail || null,
      });
    } catch (err) {
      console.error('Failed to create notification:', err);
    }
  };

  const handleApprove = async () => {
    setSubmitting(true);
    await insertNotification('approval');
    setApproved(true);
    setSubmitting(false);
    toast.success('Project approved! The team has been notified.');
  };

  const handleRevision = async () => {
    await insertNotification('revision');
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <Card className="border-border bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Questions or Revisions?
                </h2>
                <p className="text-muted-foreground">
                  Contact us for any questions, revision requests, or additional deliverables.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  {email && (
                    <a 
                      href={`mailto:${email}?subject=Regarding: ${projectTitle}`}
                      className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                    >
                      <Mail className="w-5 h-5 text-primary" />
                      <span>{email}</span>
                    </a>
                  )}
                  {phone && (
                    <a 
                      href={`tel:${phone.replace(/\D/g, '')}`}
                      className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="w-5 h-5 text-primary" />
                      <span>{phone}</span>
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" asChild className="gap-2" onClick={handleRevision}>
                  <a href={`mailto:${email}?subject=Revision Request: ${projectTitle}`} target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="w-4 h-4" />
                    Request Revision
                  </a>
                </Button>
                
                {showApprovalButton && (
                  <Button 
                    onClick={handleApprove}
                    disabled={approved || submitting}
                    className="gap-2"
                    variant={approved ? "secondary" : "default"}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {approved ? 'Approved' : submitting ? 'Submitting...' : 'Mark as Approved'}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactSupport;
