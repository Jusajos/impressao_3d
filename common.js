// Carrega os dados do site: do Supabase (tabela "site", linha id=1) ou do data.json.
window.Site = (() => {
  const cfg = window.SITE_CONFIG || {};
  const online = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  let client = null;
  function sb() {
    if (!online) return null;
    if (!client) client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    return client;
  }
  async function local() {
    const r = await fetch('data.json', { cache: 'no-store' });
    if (!r.ok) throw new Error('Não consegui ler o data.json');
    return r.json();
  }
  async function load() {
    if (window.EMBED_DATA) return JSON.parse(JSON.stringify(window.EMBED_DATA));
    if (online) {
      try {
        const { data, error } = await sb().from('site').select('dados').eq('id', 1).maybeSingle();
        if (error) throw error;
        if (data && data.dados) return data.dados;
      } catch (e) { console.warn('Supabase indisponível, usando data.json', e); }
    }
    return local();
  }
  async function save(dados) {
    if (!online) throw new Error('Supabase não configurado');
    const { error } = await sb().from('site').upsert({ id: 1, dados, atualizado_em: new Date().toISOString() });
    if (error) throw error;
  }
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const brl = (v) => 'R$ ' + (Number(v) || 0).toFixed(2).replace('.', ',');
  const label = (c) => c ? (c.tipo === 'silk' ? c.nome + ' silk' : c.tipo === 'matte' ? c.nome + ' fosco' : c.nome) : '';
  const swatchBg = (c) => c.hex2 ? `repeating-linear-gradient(180deg,${c.hex} 0 7px,${c.hex2} 7px 14px)` : c.hex;
  return { online, sb, load, local, save, esc, brl, label, swatchBg };
})();
