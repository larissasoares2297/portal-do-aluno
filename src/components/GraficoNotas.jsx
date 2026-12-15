export default function GraficoNotas({ redacoes }) {
  const corrigidas = redacoes.filter(
    r => r.status === "corrigida"
  );

  if (corrigidas.length === 0) return null;

  return (
    <div className="grafico">
      <h2 className="grafico-tit">Notas das corrigidas</h2>

      <div className="barras">
        {corrigidas.map((r) => (
          <div className="barra" key={r.id}>
            <span>{r.tema}</span>

            <div
              className="barra-fill"
              style={{ width: `${r.nota / 10}%` }}
            />

            <span>{r.nota}</span>
          </div>
        ))}
      </div>
    </div>
  );
}