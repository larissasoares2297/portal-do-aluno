export default function Resumo({ redacoes }) {
  const corrigidas = redacoes.filter(
    r => r.status === "corrigida"
  );

  const media = corrigidas.length > 0
    ? Math.round(
        corrigidas.reduce((s, r) => s + r.nota, 0)
        / corrigidas.length
      )
    : 0;

  return (
    <div className="resumo">

      <div className="stat">
        <span className="num">{redacoes.length}</span>
        <span className="rot">Redações</span>
      </div>

      <div className="stat">
        <span className="num">{corrigidas.length}</span>
        <span className="rot">Corrigidas</span>
      </div>

      <div className="stat">
        <span className="num">{media}</span>
        <span className="rot">Média</span>
      </div>

    </div>
  );
}