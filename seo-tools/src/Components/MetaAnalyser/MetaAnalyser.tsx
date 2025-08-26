import type { AnalysisResult } from '../Table/types';
import { useState } from 'react';

const MetaAnalyser = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!url) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `http://localhost:5000/api/analyze?url=${encodeURIComponent(url)}`
      );
      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Ошибка при запросе к серверу');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Анализатор мета-тегов</h2>
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Введите URL (https://example.com)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          className="btn btn-primary"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? 'Анализ...' : 'Анализировать'}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {result && (
        <div className="mt-4">
          <h4>Результаты:</h4>
          <p>
            <strong>Title:</strong> {result.title || '—'}
          </p>
          <p>
            <strong>Description:</strong> {result.description || '—'}
          </p>

          <h5>Заголовки:</h5>
          {Object.entries(result.headings).map(([tag, values]) => (
            <div key={tag}>
              <strong>{tag.toUpperCase()}:</strong>
              <ul>
                {values.length > 0 ? (
                  values.map((h, i) => <li key={i}>{h}</li>)
                ) : (
                  <li>—</li>
                )}
              </ul>
            </div>
          ))}

          <h5>Проверки:</h5>
          <ul>
            <li>Длина title: {result.checks.titleLength} символов</li>
            <li>
              Длина description: {result.checks.descriptionLength} символов
            </li>
            <li>
              {result.checks.titleMissing
                ? '⚠️ Title отсутствует'
                : '✅ Title найден'}
            </li>
            <li>
              {result.checks.descriptionMissing
                ? '⚠️ Description отсутствует'
                : '✅ Description найден'}
            </li>
            <li>
              {result.checks.multipleH1 ? '⚠️ Несколько H1' : '✅ Один H1'}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default MetaAnalyser;
