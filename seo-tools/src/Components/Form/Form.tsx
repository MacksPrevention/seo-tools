import { useState } from 'react';
import type { FormEvent } from 'react';
import type { SerpResult } from '../Table/types';

interface FormProps {
  setResult: (data: SerpResult[]) => void;
}

const Form = ({ setResult }: FormProps) => {
  const [key, setKey] = useState('');
  const [searchEngine, setSearchEngine] = useState('google');
  const [top, setTop] = useState('10');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:5000/api/parse?key=${encodeURIComponent(
          key
        )}&engine=${searchEngine}&top=${top}`
      );
      const data: SerpResult[] = await res.json();
      if (!data || data.length === 0) {
        alert('Нет данных по вашему запросу');
      } else {
        setResult(data);
      }
    } catch (error) {
      console.error('Error fetching results', error);
      alert('Ошибка при получении данных');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-inline" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          className="form-control"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Введите ключ"
        />
        <button
          className="btn btn-outline-secondary"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Загрузка...' : 'Parse'}
        </button>
      </div>

      <select
        className="form-select"
        value={searchEngine}
        onChange={(e) => setSearchEngine(e.target.value)}
      >
        <option value="google">Google</option>
        <option value="yandex">Yandex</option>
      </select>

      <select
        className="form-select"
        value={top}
        onChange={(e) => setTop(e.target.value)}
      >
        <option value="10">Top-10</option>
        <option value="20">Top-20</option>
      </select>
    </form>
  );
};

export default Form;
