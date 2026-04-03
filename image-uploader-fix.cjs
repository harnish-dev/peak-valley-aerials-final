const fs = require('fs');
let content = fs.readFileSync('src/components/admin/ImageUploader.tsx', 'utf8');

// Remove the getSession timeout logic
content = content.replace(
  `    let session;
    try {
      const { data } = await withTimeout(supabase.auth.getSession(), 10000);
      session = data.session;
    } catch {
      toast.error('Session check timed out. Please refresh the page.');
      setUploading(false);
      return;
    }
    
    if (!session) {
      toast.error('You must be logged in to upload images. Please refresh and sign in again.');
      setUploading(false);
      return;
    }
    console.log('[ImageUploader] Auth verified, email:', session.user?.email);`,
  `    // Rely on Supabase client's embedded token tracking for auth`
);

// Remove the retry / refresh session logic inside the loop
const oldLoopErrorHandling = `        let uploadError: any = null;
        const { error } = await withTimeout(
          supabase.storage.from('project-images').upload(path, file, { cacheControl: '3600', upsert: false })
        );
        uploadError = error;

        // Retry once on auth errors (stale token after tab switch)
        if (uploadError && (uploadError.message?.includes('not authorized') || uploadError.message?.includes('JWT'))) {
          console.log('[ImageUploader] Auth error, refreshing session and retrying...');
          try {
            const { data: { session: refreshed } } = await withTimeout(supabase.auth.refreshSession(), 10000);
            if (refreshed) {
              const retryPath = \`\${projectSlug}/\${Date.now()}-\${Math.random().toString(36).slice(2)}-retry.\${ext}\`;
              const { error: retryErr } = await withTimeout(
                supabase.storage.from('project-images').upload(retryPath, file, { cacheControl: '3600', upsert: false })
              );
              if (!retryErr) {
                uploadError = null;
                const { data: retryUrlData } = supabase.storage.from('project-images').getPublicUrl(retryPath);
                uploaded.push({ url: retryUrlData.publicUrl, name: file.name, size: file.size, category });
                setUploadProgress(Math.round(((i + 1) / files.length) * 100));
                continue;
              }
            }
          } catch (refreshErr) {
            console.error('[ImageUploader] Session refresh failed:', refreshErr);
          }
        }

        if (uploadError) {
          console.error(\`[ImageUploader] Upload error for \${file.name}:\`, uploadError);
          toast.error(\`Failed to upload \${file.name}: \${uploadError.message}\`);
          errorCount++;
          continue;
        }`;

const newLoopErrorHandling = `        const { error } = await withTimeout(
          supabase.storage.from('project-images').upload(path, file, { cacheControl: '3600', upsert: false })
        );

        if (error) {
          console.error(\`[ImageUploader] Upload error for \${file.name}:\`, error);
          if (error.message?.includes('not authorized') || error.message?.includes('JWT')) {
            toast.error('Session expired. Please refresh the page and sign in again.');
            setUploading(false);
            return;
          }
          toast.error(\`Failed to upload \${file.name}: \${error.message}\`);
          errorCount++;
          continue;
        }`;

content = content.replace(oldLoopErrorHandling, newLoopErrorHandling);

fs.writeFileSync('src/components/admin/ImageUploader.tsx', content);
console.log('ImageUploader updated');
