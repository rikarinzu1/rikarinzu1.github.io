// Yetkili Servis: 1.0.6'ya geçen oyuncu hem eski (santiye-holding) hem yeni projede satır bırakır, 7 günlük sayıda iki kez çıkar (30 Aralık 2026).
// Kimlikler ayrı olduğu için eşleme tahminidir: ad + ilk ilçe + cihaz aynı, seviye ve ilçe geri düşmemiş, yeni kayıt eskisinin son görülmesinden önce açılmamış; bire bir.
// sorgu(y, govde): y 'eski' | 'yeni', runQuery cevabı. Sonuç [{t, a}] (a: Android) 6 saat bu tarayıcıda saklanır, çünkü iki listeyi de okur (~2 bin okuma).
window.ysCift = async sorgu => {
  const K = 'izea.ysCift'; try { const k = JSON.parse(localStorage.getItem(K)); if (k && Date.now() - k.z < 216e5) return k.L; } catch {}
  const s = v => +(v?.integerValue ?? v?.doubleValue ?? 0) || 0, E = new Date(Date.now() - 7 * 864e5).toISOString();
  const cek = async y => (await sorgu(y, { structuredQuery: { from: [{ collectionId: 'ysSira' }], select: { fields: ['t', 'n', 'd', 'p', 'i', 'l'].map(f => ({ fieldPath: f })) }, where: { fieldFilter: { field: { fieldPath: 't' }, op: 'GREATER_THAN', value: { timestampValue: E } } }, limit: 10000 } })).filter(x => x.document).map(x => { const f = x.document.fields; return { t: +new Date(f.t.timestampValue), c: +new Date(x.document.createTime), k: [(f.n?.stringValue || '').toLocaleLowerCase('tr'), f.d?.stringValue, f.p?.stringValue].join('|'), a: f.p?.stringValue === 'a' ? 1 : 0, i: s(f.i), l: s(f.l) }; });
  const [e, n] = await Promise.all([cek('eski'), cek('yeni')]), M = new Map(), L = [];
  n.sort((a, b) => a.c - b.c).forEach(x => M.set(x.k, [...(M.get(x.k) || []), x]));
  e.sort((a, b) => a.t - b.t).forEach(x => { const Y = M.get(x.k) || [], j = Y.findIndex(y => y.l >= x.l && y.i >= x.i && y.c >= x.t - 36e5); if (j >= 0) { Y.splice(j, 1); L.push({ t: x.t, a: x.a }); } });
  try { localStorage.setItem(K, JSON.stringify({ z: Date.now(), L })); } catch {} return L;
};
