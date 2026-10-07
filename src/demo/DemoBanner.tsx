/** Faixa fixa do modo demonstração: deixa claro que as cotações são inventadas. */
export function DemoBanner() {
  return (
    <div role="note" className="demo-banner px-4 py-2 text-center text-sm font-semibold">
      <span className="font-extrabold uppercase tracking-wide">Ambiente de demonstração</span>
      {" · "}Cotações simuladas, não são preços reais · Projeto de portfólio
    </div>
  );
}
