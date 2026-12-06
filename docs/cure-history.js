const aliases = new Map([
  ['ventriloquest cough', 'ventriloquist cough'],
  ['chill', 'ill chill']
]);

function ailmentKey(name) {
  const label = (name.match(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/)?.[1] || name)
    .replace(/[★☆]/g, '').replace(/[’‘]/g, "'").trim().toLowerCase();
  return aliases.get(label) || label;
}

export function recordCures(text, cures) {
  const headings = [...text.matchAll(/^#{2,6}[ \t]+(.+)\r?$/gm)];
  for (const [index, heading] of headings.entries()) {
    const title = heading[1].trim();
    if (!/^Potion(?: \(Raven Loft\))?$/i.test(title)) continue;
    const block = text.slice(heading.index + heading[0].length, headings[index + 1]?.index);
    const outcome = block.match(/\[outcome::\s*([^\]]+)\]/i)?.[1].trim();
    const payment = block.match(/\[item::\s*Silver\]\s*\[qty::\s*(\d+)\s*\]/i);
    if (outcome ? !/^cured$/i.test(outcome) : !(Number(payment?.[1]) > 0)) continue;

    let ailment = block.match(/\[ailment::\s*(\[\[[^\]]+\]\]|[^\]]+)\]/i)?.[1];
    if (!ailment) {
      const preceding = text.slice(0, heading.index);
      const raven = /Raven Loft/i.test(title);
      const cases = [...preceding.matchAll(/^(Raven Loft|(?:Patient|Name):[^\r\n]+)\r?\nAilment:[ \t]*([^\r\n]+)/gim)];
      ailment = cases.filter(match => /^Raven Loft$/i.test(match[1]) === raven).at(-1)?.[2];
    }
    if (!ailment) continue;
    const key = ailmentKey(ailment);
    const potion = block.trimStart().match(/^\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/)?.[1];
    const summary = cures.get(key) || { count: 0, potions: new Set() };
    summary.count++;
    if (potion) summary.potions.add(potion);
    cures.set(key, summary);
  }
}

let history;
export async function showCureHistory(container, ailment) {
  try {
    history ||= readJournal();
    const { cures, recipes } = await history;
    const summary = cures.get(ailmentKey(ailment));
    container.textContent = 'Mirabel has cured this ailment ' + (summary?.count || 0) + ' ' +
      (summary?.count === 1 ? 'time' : 'times') + ' in the journal.';
    if (!summary?.potions.size) return;
    const list = document.createElement('ul');
    for (const potion of summary.potions) {
      const item = document.createElement('li');
      item.textContent = potion;
      if (recipes.has(potion)) {
        const link = document.createElement('a');
        link.href = './#potions/' + encodeURIComponent(potion);
        link.textContent = potion;
        item.replaceChildren(link);
      }
      list.append(item);
    }
    container.append(list);
  } catch {
    history = undefined;
    container.textContent = 'Mirabel’s cure history is temporarily unavailable.';
  }
}

async function readJournal() {
  const files = JSON.parse(document.getElementById('cure-files').textContent);
  const entries = files.filter(path => path.startsWith('/data/entries/'));
  const recipes = new Set(files.filter(path => path.startsWith('/data/potions/'))
    .map(path => path.split('/').at(-1).replace(/\.md$/, '')));
  const texts = await Promise.all(entries.map(async path => {
    const url = './' + path.slice(1).split('/').map(encodeURIComponent).join('/');
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Could not read ' + path);
    return response.text();
  }));
  const cures = new Map();
  texts.forEach(text => recordCures(text, cures));
  return { cures, recipes };
}
