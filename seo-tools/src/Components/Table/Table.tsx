import ExportCsv from './Export/ExportCsv';
import type { SerpResult } from './types';

interface TableProps {
  result: SerpResult[];
}

const Table = ({ result }: TableProps) => {
  if (!result || result.length === 0) {
    return <p className="mt-3 text-danger">Нет данных для отображения</p>;
  }

  return (
    <div className="mt-3">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">№</th>
            <th scope="col">Domain</th>
            <th scope="col">Title</th>
            <th scope="col">Description</th>
            <th scope="col">SnippetLength</th>
          </tr>
        </thead>
        <tbody>
          {result.map((item, index) => {
            return (
              <tr key={item.url}>
                <th scope="row">{index + 1}</th>
                <td>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                </td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.snippetLength}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <ExportCsv result={result} />
      
    </div>
  );
};

export default Table;
