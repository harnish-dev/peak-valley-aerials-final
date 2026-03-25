import { useState } from 'react';
import { ArrowRight, User, Mail, Phone, Building2, MapPin, Layers, DollarSign, FileText, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbxKIAcEUOuuDzzweRU051qtwcEHO4aabRYZGDQ4wdqBKvo0Hi07chzo_yL8YUUarT05/exec';

// Disposable/temporary email domains to block
const BLOCKED_EMAIL_DOMAINS = [
  'tempmail.com', 'throwaway.email', 'guerrillamail.com', 'guerrillamail.net',
  'mailinator.com', 'yopmail.com', 'sharklasers.com', 'guerrillamailblock.com',
  'grr.la', 'dispostable.com', 'trashmail.com', 'trashmail.net', 'trashmail.me',
  'fakeinbox.com', 'temp-mail.org', 'tempail.com', 'tempr.email', 'discard.email',
  'discardmail.com', 'mailnesia.com', 'maildrop.cc', 'harakirimail.com',
  'tmail.ws', 'mohmal.com', 'burpcollaborator.net', 'mailnator.com',
  'getnada.com', 'tempmailo.com', '10minutemail.com', 'minutemail.com',
  'emailondeck.com', 'spamgourmet.com', 'mytemp.email', 'throwam.com',
  'filzmail.com', 'inboxkitten.com', 'binkmail.com', 'jetable.com',
  'tmpmail.net', 'tmpmail.org', 'tempmailaddress.com', 'emailfake.com',
  'crazymailing.com', 'mailcatch.com', 'odaymail.com', 'trash-mail.com',
];

const isValidName = (name: string): boolean => {
  // Must contain at least 2 letters and not be only numbers/special chars
  const letterCount = (name.match(/[a-zA-Z]/g) || []).length;
  return letterCount >= 2;
};

const isBlockedEmail = (email: string): boolean => {
  const domain = email.split('@')[1]?.toLowerCase();
  return !domain || BLOCKED_EMAIL_DOMAINS.includes(domain);
};

const serviceOptions = [
  'Aerial Photography & Videography',
  'Ground Photography & Videography',
  'Photogrammetry & 2D/3D Mapping',
  'GIS Services',
  'Augmented Reality Overlays',
  'LiDAR & Virtual Tours',
  'Construction Progress Documentation',
  'Real Estate Marketing',
  'Other',
];

const budgetOptions = [
  'Under $500',
  '$500 – $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000+',
  'Not sure yet',
];

interface QuoteFormProps {
  /** Compact mode for CTA sections (dark bg, no labels) */
  variant?: 'full' | 'compact';
  /** Pre-select a service */
  defaultService?: string;
  /** Tracks which page/section the form is on */
  formSource?: string;
  /** Custom submit button text */
  submitLabel?: string;
  /** Custom service options override */
  serviceOptionsOverride?: { value: string; label: string }[];
}

const QuoteForm = ({
  variant = 'full',
  defaultService = '',
  formSource = 'Website',
  submitLabel,
  serviceOptionsOverride,
}: QuoteFormProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: defaultService,
    location: '',
    budget: '',
    projectDetails: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.service) {
      toast({ title: 'Please fill in all required fields', variant: 'destructive' });
      return;
    }

    if (!isValidName(formData.fullName)) {
      toast({ title: 'Please enter a valid name', description: 'Name must contain at least 2 letters.', variant: 'destructive' });
      return;
    }

    if (isBlockedEmail(formData.email)) {
      toast({ title: 'Please use a valid email', description: 'Temporary or disposable email addresses are not accepted.', variant: 'destructive' });
      return;
    }

    setLoading(true);
    try {
      // Save to Supabase for admin portal viewing
      await supabase.from('contact_submissions').insert({
        full_name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        company: formData.company.trim() || null,
        service: formData.service || null,
        location: formData.location.trim() || null,
        budget: formData.budget || null,
        project_details: formData.projectDetails.trim() || null,
        form_source: formSource,
      });

      // Also send to Google Sheets webhook
      fetch(WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, formSource }),
      }).catch(() => { /* webhook is best-effort */ });

      toast({ title: 'Thank you!', description: "We'll get back to you within 24 hours." });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: defaultService,
        location: '',
        budget: '',
        projectDetails: '',
      });
    } catch {
      toast({ title: 'Something went wrong', description: 'Please try again or call us at (281) 961-6324.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const svcOptions = serviceOptionsOverride
    ? serviceOptionsOverride
    : serviceOptions.map(s => ({ value: s, label: s }));

  // ─── Compact variant (CTA sections) ───────────────────────
  if (variant === 'compact') {
    return (
      <form id="quote-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input placeholder="Full Name *" value={formData.fullName} onChange={e => handleChange('fullName', e.target.value)} className="pl-12 bg-background border-0 h-12" required />
          </div>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input type="email" placeholder="Email Address *" value={formData.email} onChange={e => handleChange('email', e.target.value)} className="pl-12 bg-background border-0 h-12" required />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input type="tel" inputMode="numeric" placeholder="Phone Number" value={formData.phone} onChange={e => handleChange('phone', e.target.value.replace(/[^0-9+\-() ]/g, ''))} className="pl-12 bg-background border-0 h-12" />
          </div>
          <div className="relative">
            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input placeholder="Company / Organization" value={formData.company} onChange={e => handleChange('company', e.target.value)} className="pl-12 bg-background border-0 h-12" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="relative">
            <Layers className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
            <Select value={formData.service} onValueChange={v => handleChange('service', v)}>
              <SelectTrigger className="pl-12 bg-background border-0 h-12">
                <SelectValue placeholder="Service Needed *" />
              </SelectTrigger>
              <SelectContent>
                {svcOptions.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input placeholder="Project Location" value={formData.location} onChange={e => handleChange('location', e.target.value)} className="pl-12 bg-background border-0 h-12" />
          </div>
        </div>

        <div className="relative">
          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
          <Select value={formData.budget} onValueChange={v => handleChange('budget', v)}>
            <SelectTrigger className="pl-12 bg-background border-0 h-12">
              <SelectValue placeholder="Budget Range" />
            </SelectTrigger>
            <SelectContent>
              {budgetOptions.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <Textarea
          placeholder="Tell us about your project, goals, and any special requirements..."
          value={formData.projectDetails}
          onChange={e => handleChange('projectDetails', e.target.value)}
          className="bg-background border-0 min-h-[80px] resize-none"
        />

        <Button type="submit" size="lg" className="w-full bg-background text-primary hover:bg-background/90 font-semibold h-12" disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
          {submitLabel || 'Request Free Quote'} <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </form>
    );
  }

  // ─── Full variant (Contact page) ──────────────────────────
  return (
    <form id="quote-form" onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fullName" className="text-sm font-medium">Full Name *</Label>
          <Input id="fullName" value={formData.fullName} onChange={e => handleChange('fullName', e.target.value)} required className="mt-2 h-12 border-muted-foreground/20 focus:border-primary" placeholder="Jane Smith" />
        </div>
        <div>
          <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
          <Input id="email" type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} required className="mt-2 h-12 border-muted-foreground/20 focus:border-primary" placeholder="jane@example.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
          <Input id="phone" type="tel" inputMode="numeric" value={formData.phone} onChange={e => handleChange('phone', e.target.value.replace(/[^0-9+\-() ]/g, ''))} className="mt-2 h-12 border-muted-foreground/20 focus:border-primary" placeholder="+1 (555) 000-0000" />
        </div>
        <div>
          <Label htmlFor="company" className="text-sm font-medium">Company / Organization</Label>
          <Input id="company" value={formData.company} onChange={e => handleChange('company', e.target.value)} className="mt-2 h-12 border-muted-foreground/20 focus:border-primary" placeholder="Acme Corp" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="service" className="text-sm font-medium">Service Needed *</Label>
          <Select value={formData.service} onValueChange={v => handleChange('service', v)}>
            <SelectTrigger className="mt-2 h-12 border-muted-foreground/20 focus:border-primary">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {svcOptions.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="location" className="text-sm font-medium">Project Location</Label>
          <Input id="location" value={formData.location} onChange={e => handleChange('location', e.target.value)} className="mt-2 h-12 border-muted-foreground/20 focus:border-primary" placeholder="City or address" />
        </div>
      </div>

      <div>
        <Label htmlFor="budget" className="text-sm font-medium">Budget Range</Label>
        <Select value={formData.budget} onValueChange={v => handleChange('budget', v)}>
          <SelectTrigger className="mt-2 h-12 border-muted-foreground/20 focus:border-primary">
            <SelectValue placeholder="Select budget range" />
          </SelectTrigger>
          <SelectContent>
            {budgetOptions.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="projectDetails" className="text-sm font-medium">Project Details</Label>
        <Textarea
          id="projectDetails"
          value={formData.projectDetails}
          onChange={e => handleChange('projectDetails', e.target.value)}
          placeholder="Tell us about your project, goals, and any special requirements..."
          className="mt-2 min-h-[140px] border-muted-foreground/20 focus:border-primary"
        />
      </div>

      <Button type="submit" size="lg" className="w-full h-14 text-lg" disabled={loading}>
        {loading ? <Loader2 className="mr-2 w-5 h-5 animate-spin" /> : <Send className="mr-2 w-5 h-5" />}
        {submitLabel || 'Submit Request'}
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>

      <p className="text-sm text-muted-foreground text-center">
        By submitting, you agree to our privacy policy. We never share your information.
      </p>
    </form>
  );
};

export default QuoteForm;
