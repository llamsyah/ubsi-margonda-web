import { september2026 } from '../data/admissions';
import { getAdmissionsStatus } from '../utils/admissionsStatus';
import { getJakartaDate, millisecondsUntilJakartaMidnight } from '../utils/calendarDate';

let refreshTimer: ReturnType<typeof setTimeout>;
function refreshWavePresentation() {
  clearTimeout(refreshTimer);
  const now = new Date();
  const status = getAdmissionsStatus(getJakartaDate(now), september2026);

  for (const item of status.waves) {
    const row = document.querySelector<HTMLElement>(`[data-pmb-wave="${item.wave.id}"]`);
    const label = row?.querySelector<HTMLElement>('[data-wave-state-label]');
    if (!row || !label) continue;

    row.dataset.state = item.state;
    label.textContent = item.state === 'active' ? 'Sedang berlaku' : item.state === 'past' ? 'Selesai' : 'Terjadwal';
    label.hidden = false;
  }
  refreshTimer = setTimeout(refreshWavePresentation, millisecondsUntilJakartaMidnight(now) + 50);
}

refreshWavePresentation();
window.addEventListener('pageshow', refreshWavePresentation);
window.addEventListener('focus', refreshWavePresentation);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') refreshWavePresentation();
});
