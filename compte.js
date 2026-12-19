/* Politique+ : comptes utilisateurs (Neon Auth + Data API).
   Synchronise votes, série, réponses aux scrutins et préférences entre appareils.
   Fonctionne sur la version web ; dans l'aperçu Claude, le réseau externe est bloqué. */
{
const NEON = {
  auth: 'https://ep-nameless-silence-bhpm2n5f.neonauth.c-10.eu-central-1.aws.neon.tech/neondb/auth',
  data: 'https://ep-nameless-silence-bhpm2n5f.apirest.c-10.eu-central-1.aws.neon.tech/neondb/rest/v1'
};
const KEYS = { votes: 'politiqueplus.votes.v1', jours: 'politiqueplus.days.v1', scrutins: 'politiqueplus.scrutins.v1', big: 'politiqueplus.big' };
const FLAG = 'politiqueplus.compte';
const ready = !NEON.auth.startsWith('__');
const sandbox = !!window.claude?.use;
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  json(k, d) { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch (e) { return d; } }
};
const rawSet = Storage.prototype.setItem;
const put = (k, v) => { try { rawSet.call(localStorage, k, v); } catch (e) {} };

let client = null, user = null, syncing = false, lastSync = null, pending = null, status = '';

/* --- styles --- */
const css = document.createElement('style');
css.textContent = `
.acb{margin-left:10px;flex:none;height:44px;min-width:44px;padding:0 14px 0 6px;border-radius:99px;border:1px solid var(--edge);background:var(--glass);color:var(--ink);display:flex;align-items:center;gap:8px;font:600 14px Inter,sans-serif}
.acb .ai{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--blue),var(--red));font:800 14px Poppins,sans-serif;color:#fff}
.acb .ai svg{width:18px;height:18px}
.acb.on{border-color:rgba(255,255,255,.35)}
@media(max-width:820px){.acb .al{display:none}.acb{padding:0 6px}}
.acm{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(3,4,16,.7);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.acm.on{display:flex}
.acd{width:min(440px,100%);max-height:calc(100dvh - 32px);overflow:auto;padding:28px;border-radius:26px;background:#0b0e2a;border:1px solid var(--edge);box-shadow:0 30px 80px rgba(0,0,0,.6);position:relative}
.acd h2{font-size:28px;margin-bottom:6px}
.acd p{color:var(--mute);margin:0 0 18px;font-size:15px}
.acx{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;font-size:22px;color:var(--mute)}
.act{display:flex;gap:4px;padding:4px;border-radius:99px;background:rgba(255,255,255,.06);margin-bottom:18px}
.act button{flex:1;min-height:42px;border-radius:99px;font-weight:600;color:var(--mute)}
.act button[aria-selected=true]{background:#fff;color:#05071a}
.acd label{display:block;font-size:13px;font-weight:600;color:var(--mute);margin:12px 0 6px}
.acd input{width:100%;min-height:48px;padding:0 16px;border-radius:14px;border:1px solid var(--edge);background:rgba(255,255,255,.05);color:var(--ink);font:16px Inter,sans-serif}
.acd input:focus{outline:2px solid var(--blue);outline-offset:1px}
.acd .go{width:100%;margin-top:20px;min-height:50px;border-radius:99px;background:linear-gradient(90deg,var(--blue),var(--red));color:#fff;font-weight:700;font-size:16px}
.acd .go[disabled]{opacity:.6}
.acd .lk{color:var(--mute);text-decoration:underline;font-size:14px;margin-top:14px;min-height:44px}
.acd .er{color:#ff8a9b;font-size:14px;margin-top:12px;min-height:1em}
.acd .ok{color:#7fe3b0;font-size:14px;margin-top:12px}
.acs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}
.acs div{padding:14px 10px;border-radius:16px;background:rgba(255,255,255,.05);text-align:center}
.acs b{display:block;font:800 28px/1 Poppins,sans-serif}
.acs span{font-size:12px;color:var(--mute)}
.acr{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.acr button{flex:1 1 140px;min-height:46px;border-radius:99px;border:1px solid var(--edge);background:var(--glass);font-weight:600}
.acr .dz{color:#ff8a9b}
.acy{font-size:13px;color:var(--mute)}
`;
document.head.appendChild(css);

/* --- bouton d'en-tête --- */
const bar = document.querySelector('header .bar');
const btn = document.createElement('button');
btn.type = 'button'; btn.className = 'acb'; btn.id = 'acb';
btn.setAttribute('aria-haspopup', 'dialog');
const userIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6"/></svg>';
const paintBtn = () => {
  btn.classList.toggle('on', !!user);
  const ini = user ? (user.name || user.email || '?').trim()[0].toUpperCase() : '';
  btn.innerHTML = `<span class="ai" aria-hidden="true">${user ? esc(ini) : userIcon}</span><span class="al">${user ? 'Mon compte' : 'Se connecter'}</span>`;
  btn.setAttribute('aria-label', user ? 'Mon compte, connecté en tant que ' + (user.name || user.email) : 'Se connecter ou créer un compte');
};
paintBtn();
const tsz = document.getElementById('tsz');
if (bar) bar.insertBefore(btn, tsz ? tsz.nextSibling : null);

/* --- fenêtre --- */
const modal = document.createElement('div');
modal.className = 'acm'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'ach');
modal.innerHTML = '<div class="acd"></div>';
document.body.appendChild(modal);
const box = modal.firstChild;
let mode = 'in', lastFocus = null;
const open = () => { lastFocus = document.activeElement; draw(); modal.classList.add('on'); setTimeout(() => (box.querySelector('input') || box.querySelector('button'))?.focus(), 30); };
const close = () => { modal.classList.remove('on'); lastFocus?.focus?.(); };
modal.addEventListener('click', e => { if (e.target === modal) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) close(); });
btn.addEventListener('click', open);

const counts = () => {
  const v = ls.json(KEYS.votes, {}), j = ls.json(KEYS.jours, []), s = ls.json(KEYS.scrutins, {});
  return { votes: Object.keys(v).length, jours: j.length, scrutins: Object.keys(s).length };
};
const ago = d => { if (!d) return ''; const s = Math.round((Date.now() - d) / 1000); return s < 10 ? "à l'instant" : s < 60 ? `il y a ${s} s` : `il y a ${Math.round(s / 60)} min`; };

function draw(msg, err) {
  if (sandbox || !ready) {
    box.innerHTML = `<button class="acx" type="button" aria-label="Fermer">×</button>
      <h2 id="ach">Compte Politique+</h2>
      <p>${sandbox ? "Les comptes fonctionnent sur la version web de l'application. Dans cet aperçu, vos votes restent enregistrés sur cet appareil." : 'Les comptes seront bientôt disponibles.'}</p>`;
    box.querySelector('.acx').onclick = close; return;
  }
  if (user) {
    const c = counts();
    box.innerHTML = `<button class="acx" type="button" aria-label="Fermer">×</button>
      <h2 id="ach">Bonjour ${esc(user.name || '')}</h2>
      <p>${esc(user.email)}</p>
      <div class="acs"><div><b>${c.votes}</b><span>débats votés</span></div><div><b>${c.jours}</b><span>jours actifs</span></div><div><b>${c.scrutins}</b><span>scrutins jugés</span></div></div>
      <div class="acy" id="acy" role="status">${syncing ? 'Synchronisation…' : lastSync ? 'Synchronisé ' + ago(lastSync) + ' sur tous vos appareils.' : esc(status)}</div>
      ${msg ? `<div class="${err ? 'er' : 'ok'}" role="alert">${esc(msg)}</div>` : ''}
      <div class="acr"><button type="button" data-a="sync">Synchroniser</button><button type="button" data-a="out">Se déconnecter</button></div>
      <div class="acr"><button type="button" class="dz" data-a="wipe">Effacer mes données en ligne</button></div>`;
  } else {
    const up = mode === 'up', fg = mode === 'forgot';
    box.innerHTML = `<button class="acx" type="button" aria-label="Fermer">×</button>
      <h2 id="ach">${fg ? 'Mot de passe oublié' : up ? 'Créer un compte' : 'Connexion'}</h2>
      <p>${fg ? 'Recevez un lien pour choisir un nouveau mot de passe.' : 'Retrouvez vos votes, votre série et vos réponses sur tous vos appareils.'}</p>
      ${fg ? '' : `<div class="act" role="tablist"><button type="button" role="tab" aria-selected="${!up}" data-m="in">Connexion</button><button type="button" role="tab" aria-selected="${up}" data-m="up">Inscription</button></div>`}
      <form novalidate>
        ${up ? '<label for="acn">Prénom ou pseudo</label><input id="acn" name="name" autocomplete="nickname" required maxlength="40">' : ''}
        <label for="ace">E-mail</label><input id="ace" name="email" type="email" autocomplete="email" required>
        ${fg ? '' : `<label for="acp">Mot de passe${up ? ' (8 caractères minimum)' : ''}</label><input id="acp" name="password" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" required minlength="8">`}
        <div class="${err ? 'er' : 'ok'}" role="alert">${esc(msg || '')}</div>
        <button class="go" type="submit">${fg ? 'Envoyer le lien' : up ? 'Créer mon compte' : 'Se connecter'}</button>
      </form>
      <button type="button" class="lk" data-m="${fg ? 'in' : 'forgot'}">${fg ? 'Retour à la connexion' : 'Mot de passe oublié ?'}</button>`;
    box.querySelector('form').onsubmit = submit;
  }
  box.querySelector('.acx').onclick = close;
  box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); box.querySelector('input')?.focus(); });
  box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => action(b.dataset.a, b));
}

/* --- SDK (chargé seulement si besoin) --- */
async function sdk() {
  if (client) return client;
  const { createClient } = await import('./neon-sdk.js');
  client = createClient({ auth: { url: NEON.auth }, dataApi: { url: NEON.data } });
  return client;
}
const frErr = e => {
  const c = String(e?.code || e?.error?.code || '').toLowerCase(), m = String(e?.message || e?.error?.message || e || '');
  if (/invalid_credentials|invalid_email_or_password|invalid email or password/i.test(c + m)) return 'E-mail ou mot de passe incorrect.';
  if (/user_already_exists|already exists/i.test(c + m)) return 'Un compte existe déjà avec cet e-mail. Connectez-vous.';
  if (/password.*(short|least)|password_too_short/i.test(c + m)) return 'Mot de passe trop court (8 caractères minimum).';
  if (/email.*(invalid|valid)/i.test(c + m)) return 'Adresse e-mail invalide.';
  if (/failed to fetch|network/i.test(m)) return 'Connexion impossible. Vérifiez votre réseau.';
  return m ? 'Erreur : ' + m : 'Une erreur est survenue.';
};

async function submit(ev) {
  ev.preventDefault();
  const f = new FormData(ev.target), go = ev.target.querySelector('.go');
  const email = String(f.get('email') || '').trim(), password = String(f.get('password') || ''), name = String(f.get('name') || '').trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return draw('Adresse e-mail invalide.', true);
  if (mode !== 'forgot' && password.length < 8) return draw('Mot de passe trop court (8 caractères minimum).', true);
  if (mode === 'up' && !name) return draw('Indiquez un prénom ou un pseudo.', true);
  go.disabled = true; go.textContent = 'Un instant…';
  try {
    const c = await sdk();
    if (mode === 'forgot') {
      await c.auth.requestPasswordReset({ email, redirectTo: location.origin + location.pathname });
      mode = 'in'; return draw('Si un compte existe, un e-mail vient de partir.');
    }
    if (mode === 'up') await c.auth.signUp.email({ email, password, name });
    else await c.auth.signIn.email({ email, password });
    await refreshUser();
    if (!user) throw new Error('Session introuvable');
    put(FLAG, '1');
    draw(mode === 'up' ? 'Compte créé. Bienvenue !' : 'Connecté.');
    await sync(true);
  } catch (e) { draw(frErr(e), true); }
}

async function refreshUser() {
  const c = await sdk();
  const r = await c.auth.getSession();
  user = r?.data?.user || null;
  paintBtn();
}

async function action(a, b) {
  const c = await sdk();
  if (a === 'sync') { await sync(true); return draw(lastSync ? 'Données synchronisées.' : status, !lastSync); }
  if (a === 'out') {
    try { await c.auth.signOut(); } catch (e) {}
    user = null; lastSync = null; put(FLAG, ''); paintBtn(); mode = 'in';
    return draw('Vous êtes déconnecté. Vos votes restent sur cet appareil.');
  }
  if (a === 'wipe') {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Confirmer : tout effacer en ligne'; return; }
    const { error } = await c.from('profils').delete().eq('user_id', user.id);
    if (error) return draw(frErr(error), true);
    lastSync = null; status = 'Données en ligne effacées. Elles restent sur cet appareil.';
    return draw(status);
  }
}

/* --- synchronisation --- */
const snapshot = () => ({
  votes: ls.json(KEYS.votes, {}),
  jours: ls.json(KEYS.jours, []),
  scrutins: ls.json(KEYS.scrutins, {}),
  prefs: { big: !!ls.get(KEYS.big) }
});
const obj = x => (x && typeof x === 'object' && !Array.isArray(x)) ? x : {};
const arr = x => Array.isArray(x) ? x : [];
async function sync(merge) {
  if (!user || syncing) return;
  syncing = true; const y = document.getElementById('acy'); if (y) y.textContent = 'Synchronisation…';
  try {
    const c = await sdk();
    const loc = snapshot();
    let next = loc;
    if (merge) {
      const { data, error } = await c.from('profils').select('votes,jours,scrutins,prefs').eq('user_id', user.id).maybeSingle();
      if (error) throw error;
      if (data) {
        next = {
          votes: { ...obj(data.votes), ...loc.votes },
          jours: [...new Set([...arr(data.jours), ...loc.jours].filter(Number.isFinite))].sort((a, b) => a - b).slice(-400),
          scrutins: { ...obj(data.scrutins), ...loc.scrutins },
          prefs: { ...obj(data.prefs), ...(loc.prefs.big ? { big: true } : {}) }
        };
      }
    }
    const { error } = await c.from('profils').upsert({ user_id: user.id, ...next, maj: new Date().toISOString() }, { onConflict: 'user_id' });
    if (error) throw error;
    lastSync = Date.now(); status = '';
    const changed = JSON.stringify(next) !== JSON.stringify(loc);
    if (changed) {
      put(KEYS.votes, JSON.stringify(next.votes)); put(KEYS.jours, JSON.stringify(next.jours));
      put(KEYS.scrutins, JSON.stringify(next.scrutins)); put(KEYS.big, next.prefs.big ? '1' : '');
      sessionStorage.setItem('politiqueplus.synced', '1');
      location.reload(); return;
    }
    tally();
  } catch (e) { status = 'Synchronisation impossible : ' + frErr(e); lastSync = null; }
  finally { syncing = false; if (modal.classList.contains('on') && user) { const z = document.getElementById('acy'); if (z) z.textContent = lastSync ? 'Synchronisé ' + ago(lastSync) + ' sur tous vos appareils.' : status; } }
}
/* chaque écriture locale de l'app déclenche un envoi (regroupé) */
Storage.prototype.setItem = function (k, v) {
  rawSet.call(this, k, v);
  if (this === localStorage && user && Object.values(KEYS).includes(k)) { clearTimeout(pending); pending = setTimeout(() => sync(false), 1200); }
};

/* --- résultats collectifs (votes des membres) --- */
async function tally() {
  if (sandbox || !ready) return;
  try {
    let tok = null;
    const t = await fetch(NEON.auth + '/token/anonymous', { credentials: 'omit' }).then(r => r.ok ? r.json() : null).catch(() => null);
    tok = t?.token || t?.jwt || null;
    if (!tok) return;
    const r = await fetch(NEON.data + '/rpc/resultats', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: '{}' });
    if (!r.ok) return;
    const d = await r.json();
    if (d && typeof d === 'object') window.dispatchEvent(new CustomEvent('pp-tally', { detail: d }));
  } catch (e) {}
}

/* --- démarrage --- */
(async () => {
  if (sandbox || !ready) return;
  tally();
  if (!ls.get(FLAG)) return;
  try {
    await refreshUser();
    if (!user) { put(FLAG, ''); return; }
    const again = sessionStorage.getItem('politiqueplus.synced'); sessionStorage.removeItem('politiqueplus.synced');
    if (again) { lastSync = Date.now(); return; }
    await sync(true);
  } catch (e) {}
})();
}
