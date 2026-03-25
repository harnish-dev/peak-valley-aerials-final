import { useState } from 'react';
import { useAllPageContent, useUpdatePageContent, PageContent } from '@/hooks/usePageContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save, FileText, ChevronDown, ChevronUp } from 'lucide-react';

const PAGE_LABELS: Record<string, string> = {
  home: 'Homepage',
  about: 'About',
  services: 'Services',
  contact: 'Contact',
  gallery: 'Gallery',
};

/** Define which section fields each page has, with friendly labels */
const PAGE_SECTIONS: Record<string, { key: string; label: string; multiline?: boolean }[]> = {
  home: [
    { key: 'services_heading', label: 'Services Section Heading' },
    { key: 'services_subtitle', label: 'Services Section Subtitle', multiline: true },
    { key: 'process_heading', label: 'Process Section Heading' },
    { key: 'process_subtitle', label: 'Process Section Subtitle', multiline: true },
    { key: 'benefits_heading', label: 'Benefits Section Heading' },
    { key: 'benefits_subtitle', label: 'Benefits Section Subtitle', multiline: true },
    { key: 'faq_heading', label: 'FAQ Section Heading' },
  ],
  about: [
    { key: 'mission_heading', label: 'Mission Section Heading' },
    { key: 'mission_body', label: 'Mission Paragraph 1', multiline: true },
    { key: 'mission_body_2', label: 'Mission Paragraph 2', multiline: true },
    { key: 'journey_heading', label: 'Journey Section Heading' },
    { key: 'journey_subtitle', label: 'Journey Subtitle', multiline: true },
    { key: 'founder_bio', label: 'Founder Bio Paragraph 1', multiline: true },
    { key: 'founder_bio_2', label: 'Founder Bio Paragraph 2', multiline: true },
  ],
  services: [
    { key: 'services_heading', label: 'Services Grid Heading' },
    { key: 'services_subtitle', label: 'Services Grid Subtitle', multiline: true },
    { key: 'process_heading', label: 'Process Section Heading' },
    { key: 'process_subtitle', label: 'Process Section Subtitle', multiline: true },
    { key: 'why_heading', label: 'Why Choose Us Heading' },
    { key: 'why_body', label: 'Why Choose Us Body', multiline: true },
  ],
  contact: [
    { key: 'get_in_touch_heading', label: 'Get In Touch Heading' },
    { key: 'get_in_touch_subtitle', label: 'Get In Touch Subtitle', multiline: true },
    { key: 'form_heading', label: 'Form Section Heading' },
    { key: 'form_subtitle', label: 'Form Section Subtitle', multiline: true },
    { key: 'testimonials_heading', label: 'Testimonials Heading' },
    { key: 'testimonials_subtitle', label: 'Testimonials Subtitle', multiline: true },
    { key: 'faq_heading', label: 'FAQ Section Heading' },
    { key: 'faq_subtitle', label: 'FAQ Subtitle', multiline: true },
  ],
  gallery: [],
};

const PageContentManager = () => {
  const { data: pages, isLoading } = useAllPageContent();
  const updateMutation = useUpdatePageContent();
  const { toast } = useToast();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<PageContent>>({});
  const [sectionsForm, setSectionsForm] = useState<Record<string, string>>({});
  const [showSections, setShowSections] = useState(true);

  const selectPage = (page: PageContent) => {
    setSelectedSlug(page.page_slug);
    setForm({
      id: page.id,
      hero_heading: page.hero_heading ?? '',
      hero_subheading: page.hero_subheading ?? '',
      meta_title: page.meta_title ?? '',
      meta_description: page.meta_description ?? '',
    });
    setSectionsForm({ ...(page.sections ?? {}) });
  };

  const handleSave = async () => {
    if (!form.id) return;
    try {
      await updateMutation.mutateAsync({
        id: form.id,
        hero_heading: form.hero_heading,
        hero_subheading: form.hero_subheading,
        meta_title: form.meta_title,
        meta_description: form.meta_description,
        sections: sectionsForm,
      });
      toast({ title: 'Page updated', description: `${PAGE_LABELS[selectedSlug!] || selectedSlug} content saved.` });
    } catch {
      toast({ title: 'Save failed', description: 'Could not update page content.', variant: 'destructive' });
    }
  };

  const sectionFields = selectedSlug ? (PAGE_SECTIONS[selectedSlug] ?? []) : [];

  if (isLoading) {
    return <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Page Content</h2>
        <p className="text-muted-foreground">Edit hero sections, SEO metadata, and page section text.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        {pages?.map((page) => (
          <Button
            key={page.page_slug}
            variant={selectedSlug === page.page_slug ? 'default' : 'outline'}
            className="w-full"
            onClick={() => selectPage(page)}
          >
            <FileText className="h-4 w-4 mr-2" />
            {PAGE_LABELS[page.page_slug] || page.page_slug}
          </Button>
        ))}
      </div>

      {selectedSlug && (
        <>
          {/* Hero & SEO Card */}
          <Card>
            <CardHeader>
              <CardTitle>{PAGE_LABELS[selectedSlug] || selectedSlug} — Hero & SEO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Hero Heading</Label>
                <Input
                  value={form.hero_heading ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, hero_heading: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Hero Subheading</Label>
                <Textarea
                  value={form.hero_subheading ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, hero_subheading: e.target.value }))}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>SEO Title</Label>
                <Input
                  value={form.meta_title ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, meta_title: e.target.value }))}
                />
                <p className="text-xs text-muted-foreground">{(form.meta_title ?? '').length}/60 characters recommended</p>
              </div>
              <div className="space-y-2">
                <Label>SEO Description</Label>
                <Textarea
                  value={form.meta_description ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, meta_description: e.target.value }))}
                  rows={2}
                />
                <p className="text-xs text-muted-foreground">{(form.meta_description ?? '').length}/160 characters recommended</p>
              </div>
            </CardContent>
          </Card>

          {/* Section Content Card */}
          {sectionFields.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{PAGE_LABELS[selectedSlug] || selectedSlug} — Section Text</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowSections(!showSections)}>
                    {showSections ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
              </CardHeader>
              {showSections && (
                <CardContent className="space-y-4">
                  {sectionFields.map((field) => (
                    <div key={field.key} className="space-y-2">
                      <Label>{field.label}</Label>
                      {field.multiline ? (
                        <Textarea
                          value={sectionsForm[field.key] ?? ''}
                          onChange={(e) => setSectionsForm((s) => ({ ...s, [field.key]: e.target.value }))}
                          rows={3}
                        />
                      ) : (
                        <Input
                          value={sectionsForm[field.key] ?? ''}
                          onChange={(e) => setSectionsForm((s) => ({ ...s, [field.key]: e.target.value }))}
                        />
                      )}
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>
          )}

          <Button onClick={handleSave} disabled={updateMutation.isPending} size="lg">
            {updateMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save All Changes
          </Button>
        </>
      )}
    </div>
  );
};

export default PageContentManager;
