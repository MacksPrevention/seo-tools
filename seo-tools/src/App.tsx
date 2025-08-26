import { useState } from 'react';
import Form from './Components/Form/Form';
import Table from './Components/Table/Table';
import type { SerpResult } from './Components/Table/types';
import IndexChecker from './Components/IndexChecker/IndexChecker';
import MetaAnalyser from './Components/MetaAnalyser/MetaAnalyser';

function App() {
  const [result, setResult] = useState<SerpResult[]>([]);

  return (
    <div className="container">
      <h1>SEO Tools</h1>
      <Form setResult={setResult} />
      <Table result={result} />
      <MetaAnalyser />
      <IndexChecker />
    </div>
  );
}

export default App;
