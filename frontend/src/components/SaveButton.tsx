import { Bookmark } from 'lucide-react';

export default function SaveButton({ saved, onClick }: { saved: boolean; onClick: () => void }) {
  return (
    <button className={`icon-button ${saved ? 'is-saved' : ''}`} type="button" onClick={onClick} aria-label={saved ? 'Remove saved tender' : 'Save tender'} title={saved ? 'Remove saved tender' : 'Save tender'}>
      <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}
