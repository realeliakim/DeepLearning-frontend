export default function ResultsTable({ results }) {
  if (!results.length) {
    return <p>Nenhum resultado carregado.</p>;
  }

  return (
    <table border="1" cellPadding="8" cellSpacing="0" width="100%">
      <thead>
        <tr>
          <th>#</th>
          <th>Lemma</th>
          <th>Forma</th>
          <th>Referência</th>
          <th>Contexto</th>
          <th>Final</th>
          <th>Semantic</th>
          <th>Lexical</th>
        </tr>
      </thead>
      <tbody>
        {results.map((row, index) => (
          <tr key={`${row.reference}-${index}`}>
            <td>{row.rank || index + 1}</td>
            <td>{row.lemma}</td>
            <td>{row.form}</td>
            <td>{row.reference}</td>
            <td>{row.context}</td>
            <td>{row.final_score}</td>
            <td>{row.semantic_score}</td>
            <td>{row.lexical_score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
