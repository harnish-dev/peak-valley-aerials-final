const fs = require('fs');
let text = fs.readFileSync('src/pages/admin/components/PortfolioManager.tsx', 'utf8');

const regexCover = /const uploadCoverImage = async \(file: File\) => \{([\s\S]*?)\};/;
const newCoverFunction = `const uploadCoverImage = async (file: File) => {
    if (file.size > 5 * 1024 * 1024) { toast({ title: 'File too large', description: 'Limit is 5MB', variant: 'destructive' }); return; }
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const path = \`covers/\${Date.now()}-\${Math.random().toString(36).slice(2)}.\${ext}\`;
    try {
      setUploadingCover(true);
      const { error } = await supabase.storage.from('project-images').upload(path, file, { cacheControl: '3600', upsert: false });
      if (error) {
        toast({ title: 'Failed to upload cover image', description: error.message, variant: 'destructive' });
        return;
      }
      const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(path);
      setForm(f => ({ ...f, cover_image: urlData.publicUrl }));
      toast({ title: 'Cover image uploaded' });
    } catch (err: any) {
      toast({ title: 'Upload error', description: err?.message || 'Please check your connection and try again.', variant: 'destructive' });
    } finally {
      setUploadingCover(false);
    }
  };`;

text = text.replace(regexCover, newCoverFunction);

// For the UI rendering fix, I will also use regex carefully
const renderCoverRegex = /<div\s+onClick=\{\(\) => coverInputRef\.current\?\.click\(\)\}\s+className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-primary\/50 transition-colors w-48"\s+>\s+<Upload className="h-6 w-6 mx-auto mb-1 text-muted-foreground" \/>\s+<p className="text-xs text-muted-foreground">Click to upload<\/p>\s+<\/div>/m;
const newRenderCover = `<div
                onClick={() => !uploadingCover && coverInputRef.current?.click()}
                className={\`border-2 border-dashed rounded-lg p-4 text-center transition-colors w-48 \${uploadingCover ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary/50'}\`}
              >
                {uploadingCover ? (
                  <div className="flex flex-col items-center justify-center py-1">
                    <Loader2 className="h-6 w-6 mx-auto mb-1 animate-spin text-primary" />
                    <p className="text-xs text-muted-foreground">Uploading...</p>
                  </div>
                ) : (
                  <>
                    <Upload className="h-6 w-6 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Click to upload</p>
                  </>
                )}
              </div>`;

text = text.replace(renderCoverRegex, newRenderCover);

fs.writeFileSync('src/pages/admin/components/PortfolioManager.tsx', text);
console.log('Fixed cover upload logic via node scripts!');
