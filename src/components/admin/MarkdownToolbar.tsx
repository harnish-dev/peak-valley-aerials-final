import { Bold, Italic, Heading2, Heading3, List, ListOrdered, Link, Image, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RefObject } from 'react';

interface MarkdownToolbarProps {
  textareaRef: RefObject<HTMLTextAreaElement>;
  onInsert: (before: string, after?: string, defaultText?: string) => void;
  showPreview: boolean;
  onTogglePreview: () => void;
}

const MarkdownToolbar = ({ onInsert, showPreview, onTogglePreview }: MarkdownToolbarProps) => {
  const tools = [
    { icon: Bold, label: 'Bold', before: '**', after: '**', default: 'bold text' },
    { icon: Italic, label: 'Italic', before: '*', after: '*', default: 'italic text' },
    { icon: Heading2, label: 'H2', before: '## ', after: '', default: 'Heading' },
    { icon: Heading3, label: 'H3', before: '### ', after: '', default: 'Subheading' },
    { icon: List, label: 'Bullet List', before: '- ', after: '', default: 'List item' },
    { icon: ListOrdered, label: 'Numbered List', before: '1. ', after: '', default: 'List item' },
    { icon: Link, label: 'Link', before: '[', after: '](https://)', default: 'link text' },
    { icon: Image, label: 'Image', before: '![', after: '](https://image-url)', default: 'alt text' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1 p-2 border rounded-t-md bg-muted/50">
      {tools.map(({ icon: Icon, label, before, after, default: def }) => (
        <Button
          key={label}
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          title={label}
          onClick={() => onInsert(before, after, def)}
        >
          <Icon className="h-4 w-4" />
        </Button>
      ))}
      <div className="ml-auto">
        <Button type="button" variant="ghost" size="sm" onClick={onTogglePreview} className="h-8 gap-1 text-xs">
          {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {showPreview ? 'Edit' : 'Preview'}
        </Button>
      </div>
    </div>
  );
};

export default MarkdownToolbar;
