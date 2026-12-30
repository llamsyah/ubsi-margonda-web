const comparison = document.querySelector<HTMLElement>('[data-program-comparison]');
const picker = comparison?.querySelector<HTMLFieldSetElement>('[data-comparison-picker]');
const announcement = comparison?.querySelector<HTMLElement>('[data-comparison-status]');
const selects = picker?.querySelector<HTMLElement>('[data-comparison-selects]');
const [first, second] = Array.from(picker?.querySelectorAll('select') ?? []);
const modes = Array.from(picker?.querySelectorAll<HTMLInputElement>('input[name="compare-mode"]') ?? []);

if (comparison && picker && announcement && selects && first && second) {
  const keys = ['prodi-1', 'prodi-2'] as const;
  const allowed = Array.from(first.options, option => option.value);
  const rows = Array.from(comparison.querySelectorAll<HTMLElement>('[data-comparison-row]'), row => ({
    row,
    cells: Array.from(row.querySelectorAll<HTMLElement>('[data-comparison-program]')),
  }));
  const selectionFromUrl = (): [string, string] => {
    const query = new URLSearchParams(location.search);
    const left = allowed.find(id => id === query.get(keys[0])) ?? allowed[0];
    const right = allowed.find(id => id !== left && id === query.get(keys[1])) ?? allowed.find(id => id !== left)!;
    return [left, right];
  };
  let selection = selectionFromUrl();
  const showAllFromUrl = () => new URLSearchParams(location.search).get('mode') === '4';
  let showAll = showAllFromUrl();

  const render = () => {
    const [left, right] = selection;
    const visible = showAll ? allowed : selection;
    selects.hidden = showAll;
    comparison.classList.toggle('compare-pair', !showAll);
    modes.forEach(mode => { mode.checked = mode.value === (showAll ? '4' : '2'); });
    first.value = left;
    second.value = right;
    for (const { row, cells } of rows) {
      for (const cell of cells) {
        cell.hidden = !visible.includes(cell.dataset.comparisonProgram ?? '');
      }
      const selectedCells = visible.flatMap(id => cells.filter(cell => cell.dataset.comparisonProgram === id));
      row.prepend(...selectedCells);
    }
    announcement.textContent = showAll ? `Menampilkan ${allowed.length} prodi.` : `Membandingkan ${first.selectedOptions[0].text} dan ${second.selectedOptions[0].text}.`;
  };

  function updateUrl() {
    const url = new URL(location.href);
    keys.forEach((key, index) => url.searchParams.set(key, selection[index]));
    if (showAll) url.searchParams.set('mode', '4');
    else url.searchParams.delete('mode');
    history.replaceState(history.state, '', url);
  }

  function changeSelection(slot: 0 | 1, value: string) {
    const other = slot === 0 ? 1 : 0;
    if (selection[other] === value) selection[other] = selection[slot];
    selection[slot] = value;
    render();
    updateUrl();
  }

  first.addEventListener('change', () => changeSelection(0, first.value));
  second.addEventListener('change', () => changeSelection(1, second.value));
  modes.forEach(mode => mode.addEventListener('change', () => {
    showAll = mode.value === '4';
    render();
    updateUrl();
  }));
  window.addEventListener('popstate', () => {
    selection = selectionFromUrl();
    showAll = showAllFromUrl();
    render();
  });
  render();
  picker.hidden = false;
}

export {};
