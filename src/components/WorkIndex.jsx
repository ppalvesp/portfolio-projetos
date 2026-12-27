export function WorkIndex() {
  return (
    <aside className="work-index" aria-labelledby="work-index-title">
      <p id="work-index-title" className="work-index-label">Seleção de trabalhos</p>
      <ol>
        <li><a href="#projeto-principal"><span className="work-index-number">01</span><span><strong>Guild Fortress</strong><small>Portal web · Full-stack</small></span><span className="work-index-arrow" aria-hidden="true">↗</span></a></li>
        <li><a href="#caso-backend-cognitive-lab"><span className="work-index-number">02</span><span><strong>Backend Cognitive Lab</strong><small>Aplicativo desktop · Backend e IA</small></span><span className="work-index-arrow" aria-hidden="true">↗</span></a></li>
        <li><a href="#caso-nubank-notion-sync"><span className="work-index-number">03</span><span><strong>Nubank → Notion Sync</strong><small>Automação · Integração de dados</small></span><span className="work-index-arrow" aria-hidden="true">↗</span></a></li>
      </ol>
      <a className="text-link work-index-all" href="#estudos">Ver estudos de caso <span aria-hidden="true">→</span></a>
    </aside>
  );
}
