// news-loader.js
// Carrega notícias via API (se configurada) ou usa um arquivo de fallback local.

(function(){
  const containerSelector = '#posts-grid';
  const container = document.querySelector(containerSelector);
  if(!container) return;

  function formatDate(iso){
    try{
      const d = new Date(iso);
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    }catch(e){ return iso; }
  }

  function renderArticles(articles){
    container.innerHTML = '';
    articles.forEach(a => {
      const card = document.createElement('article');
      card.className = 'post-card';
      card.innerHTML = `
        <div class="post-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
        <div class="post-content">
          <span class="post-category">${a.source?.name || 'Notícias'}</span>
          <h3>
            <a href="${a.url}" target="_blank" rel="noopener noreferrer">${a.title}</a>
          </h3>
          <p>${a.description || ''}</p>
          <div class="post-meta">
            <span class="date">${formatDate(a.publishedAt || a.published_at || '')}</span>
            <a href="${a.url}" class="read-more" target="_blank" rel="noopener noreferrer">Ler Mais →</a>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // Tenta carregar configuração de API (news-config.json)
  fetch('/news-config.json').then(r=>r.json()).then(cfg => {
    const provider = (cfg && cfg.provider) || '';
    const key = (cfg && cfg.apiKey) || '';
    const lang = (cfg && cfg.language) || 'pt';
    const pageSize = (cfg && cfg.pageSize) || 6;

    if(provider === 'newsapi' && key){
      const url = `https://newsapi.org/v2/top-headlines?category=technology&language=${encodeURIComponent(lang)}&pageSize=${pageSize}&apiKey=${encodeURIComponent(key)}`;
      fetch(url).then(r=>r.json()).then(data => {
        if(data && data.articles && data.articles.length) return renderArticles(data.articles);
        // fallback
        return fetch('/assets/data/sample-news.json').then(r=>r.json()).then(d=>renderArticles(d.articles));
      }).catch(()=>{
        fetch('/assets/data/sample-news.json').then(r=>r.json()).then(d=>renderArticles(d.articles));
      });
    } else if(provider === 'newsdata' && key){
      // newsdata.io API (https://newsdata.io)
      const q = encodeURIComponent((cfg && cfg.query) || 'tecnologia');
      const url = `https://newsdata.io/api/1/latest?apikey=${encodeURIComponent(key)}&q=${q}&language=${encodeURIComponent(lang)}&page=1`;
      fetch(url).then(r=>r.json()).then(data => {
        const items = data && (data.results || data.items || data.articles) || [];
        const mapped = items.map(i => ({
          title: i.title || i.name || '',
          description: i.description || i.summary || i.content || '',
          url: i.link || i.url || i.source_url || '',
          publishedAt: i.pubDate || i.pubdate || i.pubDate || i.publishedAt || i.pubDate || '',
          source: { name: i.source_id || (i.source && i.source.name) || (i.source && i.source_id) || 'News' }
        }));
        if(mapped && mapped.length) return renderArticles(mapped);
        return fetch('/assets/data/sample-news.json').then(r=>r.json()).then(d=>renderArticles(d.articles));
      }).catch(()=>{
        fetch('/assets/data/sample-news.json').then(r=>r.json()).then(d=>renderArticles(d.articles));
      });
    } else {
      // sem chave ou provider desconhecido: usa fallback local
      fetch('/assets/data/sample-news.json').then(r=>r.json()).then(d=>renderArticles(d.articles));
    }
  }).catch(()=>{
    fetch('/assets/data/sample-news.json').then(r=>r.json()).then(d=>renderArticles(d.articles));
  });

})();
