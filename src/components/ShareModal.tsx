import { useState } from 'react';
import { X, Link as LinkIcon, Check, MessageCircle } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
}

const ShareModal = ({ isOpen, onClose, title, url }: ShareModalProps) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl = url || window.location.href;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const channels = [
    { name: 'WhatsApp', color: 'bg-green-600', href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
    { name: 'Twitter', color: 'bg-sky-500', href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { name: 'Facebook', color: 'bg-blue-600', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: 'Telegram', color: 'bg-cyan-500', href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
  ];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="relative glass-card p-6 w-full max-w-sm animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 p-1 rounded-lg hover:bg-secondary transition-colors">
          <X className="w-5 h-5" />
        </button>
        <h3 className="font-display text-lg font-semibold mb-1">Share Event</h3>
        <p className="text-sm text-muted-foreground mb-5 truncate">{title}</p>

        <div className="grid grid-cols-4 gap-3 mb-5">
          {channels.map(c => (
            <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5 group">
              <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center text-white transition-transform group-hover:scale-110`}>
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-xs text-muted-foreground">{c.name}</span>
            </a>
          ))}
        </div>

        <button onClick={handleCopy} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors">
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <LinkIcon className="w-4 h-4 text-muted-foreground" />}
          <span className="text-sm flex-1 text-left truncate">{shareUrl}</span>
          <span className="text-xs text-primary font-medium">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
};

export default ShareModal;
