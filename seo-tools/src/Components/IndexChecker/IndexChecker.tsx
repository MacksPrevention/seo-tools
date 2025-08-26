import { useState } from 'react';
import type { IndexCheckResult } from '../Table/types';

const IndexChecker = () => {
  const [urlsText, setUrlsText] = useState('');
  const [results, setResults] = useState<IndexCheckResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    const urls = urlsText
      .split('\n')
      .map((u) => u.trim())
      .filter(Boolean);
    if (urls.length === 0) return;
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/index-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls }),
      });
      const data: IndexCheckResult[] = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Проверка индексации страниц</h2>
      <textarea
        className="form-control mb-3"
        rows={5}
        placeholder="Введите URL, по одному на строку"
        value={urlsText}
        onChange={(e) => setUrlsText(e.target.value)}
      />
      <button
        className="btn btn-primary mb-3"
        onClick={handleCheck}
        disabled={loading}
      >
        {loading ? 'Проверка...' : 'Проверить индекс'}
      </button>

      {results.length > 0 && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>URL</th>
              <th>Indexed</th>
              <th>Snippet / Error</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td>{r.url}</td>
                <td>{r.indexed ? '✅ Да' : '❌ Нет'}</td>
                <td>{r.snippet || r.error || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default IndexChecker;
