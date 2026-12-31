// Les deux photos du défi, et les photos des repas (clés r-…). Elles restent dans ce téléphone (IndexedDB), jamais dans la sauvegarde. Celles du défi ne sont jamais envoyées.
const ouvrir = () => new Promise((ok, non) => { const r = indexedDB.open('increvable-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error); });
const faire = async (mode, f) => { const b = await ouvrir(); try { return await new Promise((ok, non) => { const t = b.transaction('p', mode), r = f(t.objectStore('p')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => non(t.error); }); } finally { b.close(); } };
export const lire = async k => { try { const o = await faire('readonly', s => s.get(k)); return o ? new Blob([o.b], { type: 'image/jpeg' }) : null; } catch { return null; } };
export const existe = async k => { try { return (await faire('readonly', s => s.count(k))) > 0; } catch { return false; } };
export const effacer = k => faire('readwrite', s => s.delete(k)).then(() => true, () => false), toutEffacer = () => faire('readwrite', s => s.clear()).then(() => true, () => false);
// réduit l'image, enlève le lieu et la date cachés dans le fichier, puis la garde
export async function garder(k, fichier, cote = 1440) { const u = URL.createObjectURL(fichier); try { const i = new Image(); i.src = u; await i.decode(); const e = Math.min(1, cote / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * e); c.height = Math.round(i.naturalHeight * e); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); const b = await new Promise((ok, non) => c.toBlob(b => b ? ok(b) : non(Error('image')), 'image/jpeg', .86)), t = await b.arrayBuffer(); await faire('readwrite', s => s.put({ b: t }, k)); return existe(k); } finally { URL.revokeObjectURL(u); } }

// les photos de repas : la clé commence par la date. Au bout de 90 jours, elles partent toutes seules
export const cles = async () => { try { return await faire('readonly', s => s.getAllKeys()); } catch { return []; } };
export async function menageRepas(limite) { for (const k of await cles()) if (/^r-\d{8}/.test(k) && k.slice(2, 10) < limite.replace(/-/g, '')) await effacer(k); }
