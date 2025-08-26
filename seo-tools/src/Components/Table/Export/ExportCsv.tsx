import type { SerpResult } from '../types';

interface TableProps {
  result: SerpResult[];
}

const ExportCsv = ({ result }: TableProps) => {
  const handleExport = () => {
    const csv = [
      ['№', 'Domain', 'Title', 'Description', 'SnippetLength'],
      ...result.map((item, index) => [
        index + 1,
        `"${item.domain}"`,
        `"${item.title}"`,
        `"${item.description}"`,
        item.snippetLength,
      ]),
    ]
      .map((e) => e.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'results.csv';
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      type="button"
      className="mt-3 btn btn-primary"
    >
      Export CSV
    </button>
  );
};

export default ExportCsv;
