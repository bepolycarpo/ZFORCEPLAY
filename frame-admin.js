async function curateFrames() {
  const element = id => document.getElementById(id);
  const selector = element('candidate');
  const status = element('status');
  const preview = element('preview');
  const permission = element('permission');
  const difficulty = element('difficulty');
  const approve = element('approve');
  const reject = element('reject');
  const download = element('download');
  const [candidates, published] = await Promise.all(
    ['./frame-candidates.json', './frame-catalog.json'].map(async url => {
      const response = await fetch(url);
      if (!response.ok) throw new Error(url);
      return response.json();
    })
  );
  const catalog = new Map(published.map(item => [item.image, item]));
  const entries = [...new Map([...published, ...candidates].map(item => [item.image, item])).values()];
  for (const [index, item] of entries.entries()) {
    selector.add(new Option(item.anime + ' · ' + (index + 1), index));
  }
  const selected = () => entries[Number(selector.value)];
  function refresh() {
    const item = selected();
    const saved = catalog.get(item.image);
    permission.value = saved?.permission || '';
    difficulty.value = saved?.difficulty || 'easy';
    reject.disabled = !saved;
    approve.disabled = true;
    status.textContent = catalog.size + ' aprovadas no catálogo de trabalho.';
    preview.src = item.image;
  }
  preview.onload = () => { approve.disabled = !preview.naturalWidth; };
  preview.onerror = () => {
    approve.disabled = true;
    status.textContent = 'Não foi possível carregar esta cena.';
  };
  selector.onchange = refresh;
  approve.onclick = () => {
    if (!preview.complete || !preview.naturalWidth) return;
    if (!/^https:\/\//i.test(permission.value) || !permission.checkValidity()) {
      status.textContent = 'Informe o endereço HTTPS da fonte da permissão.';
      return;
    }
    const item = selected();
    catalog.set(item.image, {...item, difficulty: difficulty.value, permission: permission.value, review: 'approved'});
    reject.disabled = false;
    status.textContent = catalog.size + ' aprovadas no catálogo de trabalho.';
  };
  reject.onclick = () => {
    catalog.delete(selected().image);
    refresh();
  };
  download.onclick = () => {
    const json = JSON.stringify([...catalog.values()], null, 2) + '\n';
    const url = URL.createObjectURL(new Blob([json], {type: 'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'frame-catalog.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  download.disabled = false;
  refresh();
}
curateFrames().catch(() => {
  document.getElementById('status').textContent = 'Não foi possível carregar os catálogos.';
});
