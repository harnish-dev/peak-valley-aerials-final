const fs = require('fs');
let content = fs.readFileSync('src/pages/admin/components/PortfolioManager.tsx', 'utf8');

content = content.replace(
  "import { Edit, Trash2, Plus, ArrowLeft, Upload, X } from 'lucide-react';",
  "import { Edit, Trash2, Plus, ArrowLeft, Upload, X, Loader2 } from 'lucide-react';"
);

content = content.replace(
  "const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);",
  "const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);\n  const [isLoading, setIsLoading] = useState(true);\n  const [uploadingCover, setUploadingCover] = useState(false);"
);

content = content.replace(
  "const fetchItems = useCallback(async () => {\n    try {",
  "const fetchItems = useCallback(async () => {\n    setIsLoading(true);\n    try {"
);

content = content.replace(
  "    } catch (err: any) {\n      toast({ title: 'Load Error', description: err?.message || 'Connection timeout. Please refresh.', variant: 'destructive' });\n    }\n  }, [toast]);",
  "    } catch (err: any) {\n      toast({ title: 'Load Error', description: err?.message || 'Connection timeout. Please refresh.', variant: 'destructive' });\n    } finally {\n      setIsLoading(false);\n    }\n  }, [toast]);"
);

content = content.replace(
  "    const path = `covers/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;\n    try {",
  "    const path = `covers/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;\n    setUploadingCover(true);\n    try {"
);

content = content.replace(
  "    } catch (err: any) {\n      toast({ title: 'Upload error', description: err?.message || 'Please check your connection and try again.', variant: 'destructive' });\n    }\n  };",
  "    } catch (err: any) {\n      toast({ title: 'Upload error', description: err?.message || 'Please check your connection and try again.', variant: 'destructive' });\n    } finally {\n      setUploadingCover(false);\n    }\n  };"
);

content = content.replace(
  `<div
                onClick={() => coverInputRef.current?.click()}
                className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 transition-colors w-48"
              >
                <Upload className="h-6 w-6 mx-auto mb-1 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">Click to upload</p>
              </div>`,
  `<div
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
              </div>`
);

content = content.replace(
  `<CardContent>
          {items.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">`,
  `<CardContent>
          {isLoading ? (
            <div className="flex justify-center p-12 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">`
);

fs.writeFileSync('src/pages/admin/components/PortfolioManager.tsx', content);
