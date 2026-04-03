const fs = require('fs');
let code = fs.readFileSync('src/pages/admin/components/ProjectForm.tsx', 'utf8');

const regex = /const uploadImage = async \(file: File, pathPrefix: string\): Promise<string \| null> => \{([\s\S]*?)return urlData\.publicUrl;\s*\};/;

const replacement = `const uploadImage = async (file: File, pathPrefix: string): Promise<string | null> => {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const path = \`\${pathPrefix}/\${Date.now()}-\${Math.random().toString(36).slice(2)}.\${ext}\`;
    
    // Rely exclusively on native Supabase SDK for network timeout handling.
    const { error } = await supabase.storage.from('project-images').upload(path, file, { cacheControl: '3600', upsert: false });
    
    if (error) {
      console.error(\`[ProjectForm] Upload error (\${pathPrefix}):\`, error);
      toast.error(\`Upload failed: \${error.message}\`);
      return null;
    }
    
    const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(path);
    console.log(\`[ProjectForm] Upload success (\${pathPrefix})\`);
    return urlData.publicUrl;
  };`;

if (regex.test(code)) {
    code = code.replace(regex, replacement);
    fs.writeFileSync('src/pages/admin/components/ProjectForm.tsx', code);
    console.log('ProjectForm.tsx uploadImage replaced successfully.');
} else {
    console.error('Regex did not match in ProjectForm.tsx');
}
