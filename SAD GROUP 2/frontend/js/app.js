import { get, post } from './api.js';
export function getCurrentUser(){ try { return JSON.parse(localStorage.getItem('mh_user')); } catch { return null; } }
export function setCurrentUser(u){ localStorage.setItem('mh_user', JSON.stringify(u)); }
export function logout(){ localStorage.removeItem('mh_user'); location.href='index.html'; }
export async function loadRecent(el){
  try {
    const sessions = await get('/sessions');
    const assessments = await get('/assessments');
    let html = '';
    html += '<div class="small"><strong>Recent sessions</strong></div>';
    if (sessions && sessions.length) html += '<ul>' + sessions.slice(0,6).map(s=>`<li>${s.date} ${s.time_slot||''} — User ${s.user_id}</li>`).join('') + '</ul>';
    else html += '<div class="small">No sessions yet</div>';
    html += '<div class="small" style="margin-top:10px"><strong>Recent assessments</strong></div>';
    if (assessments && assessments.length) html += '<ul>' + assessments.slice(0,6).map(a=>`<li>Score ${a.score} — User ${a.user_id}</li>`).join('') + '</ul>';
    else html += '<div class="small">No assessments yet</div>';
    el.innerHTML = html;
  } catch (e) { el.innerHTML = '<div class="small">Unable to load recent data</div>'; }
}
