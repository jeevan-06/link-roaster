import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { api } from '../api';
import ActiveRoastCard from '../components/ActiveRoastCard';

export default function RoastPage() {
  const { id } = useParams();
  const [roast, setRoast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getRoastById(id)
      .then(data => setRoast(data.roast))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-center animate-pulse font-mono text-ash tracking-widest">
      DECRYPTING DOSSIER...
    </div>
  );

  if (error || !roast) return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-center space-y-4">
      <div className="font-mono text-ember tracking-widest">⚠ ERROR: {error || 'Dossier not found'}</div>
      <Link to="/" className="inline-block px-4 py-2 bg-smoke/10 hover:bg-smoke/20 text-cream font-mono text-xs rounded transition-colors">
        RETURN TO BASE
      </Link>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
      <Link to="/" className="inline-flex items-center gap-2 font-mono text-[10px] text-ash hover:text-cream transition-colors tracking-widest uppercase">
        <ArrowLeft size={14} /> Back to Intel Feed
      </Link>
      <ActiveRoastCard roast={roast} />
    </div>
  );
}
