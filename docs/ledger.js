const aliases = { coldrust: 'cold rust', 'smooth-croak': 'smooth croak', 'hermet snail': 'hermit snail' };

const unlimitedSupplies = [
  ['Mummified Remains', 'Basement Hollow'],
  ['Coldrust', 'Basement Hollow'],
  ['Vampire Venom', 'Basement Hollow'],
  ['Skeleton Dust', 'Basement Hollow'],
  ['Crow Coal', 'Basement Hollow'],
  ['Shock Fish', 'Fish Tank'],
  ['Wigfish', 'Fish Tank'],
];

function reagentKey(name) {
  const normalized = name.toLowerCase().replace(/’/g, "'");
  return Object.hasOwn(aliases, normalized) ? aliases[normalized] : normalized;
}

export function buildLedger(entries) {
  const stock = new Map();
  const unlimited = new Map(unlimitedSupplies.map(([name, source]) =>
    [reagentKey(name), { name, source, used: 0 }]));
  let balance = 0;

  const weeks = entries.map(entry => {
    let gained = 0;
    let spent = 0;
    const transactions = [];
    const rows = entry.text.matchAll(/\[item::\s*(\[\[[^\n]+?\]\]|[^\]\n]+)\s*\][ \t]*\[qty::?\s*([+-]?\d+)\s*\](?:[ \t]*\[source::\s*([^\]\r\n]+)\])?/gi);
    for (const [, item, amount, source] of rows) {
      const quantity = Number(amount);
      const label = item.replace(/^\[\[|\]\]$/g, '').split('|')[0].trim();
      const name = label.replace(/\s*★+\s*$/, '');
      if (name.toLowerCase() === 'silver') {
        gained += Math.max(0, quantity);
        spent += Math.max(0, -quantity);
        transactions.push({ name: 'Silver', quantity });
      } else if (label.includes('★')) {
        const key = reagentKey(name);
        const supply = unlimited.get(key);
        if (quantity < 0 && supply && source?.trim().toLowerCase() === supply.source.toLowerCase()) {
          supply.used -= quantity;
          transactions.push({ name, quantity, source: supply.source });
          continue;
        }
        const reagent = stock.get(key) || { name, added: 0, removed: 0 };
        reagent.added += Math.max(0, quantity);
        reagent.removed += Math.max(0, -quantity);
        stock.set(key, reagent);
        transactions.push({ name, quantity });
      }
    }
    balance += gained - spent;
    return { entry, gained, spent, balance, transactions };
  });
  return { balance, weeks, unlimited: [...unlimited.values()], stock: [...stock.values()].sort((a, b) => a.name.localeCompare(b.name)) };
}

export function renderLedger(entries, route, escape) {
  const { balance, weeks, stock, unlimited } = buildLedger(entries);
  const row = (label, ...values) => '<tr><th scope="row">' + label + '</th>' +
    values.map(value => '<td>' + value + '</td>').join('') + '</tr>';
  const table = (headings, rows) => '<table><thead><tr>' +
    headings.map(label => '<th scope="col">' + label + '</th>').join('') +
    '</tr></thead><tbody>' + rows.join('') + '</tbody></table>';

  const silverRows = weeks.map(week => row('<a href="' + route(week.entry) + '">' +
    escape(week.entry.name) + '</a>', week.gained, week.spent, week.balance));
  const supplyRows = unlimited.map(({ name, source, used }) => row(escape(name), escape(source), "∞", used));
  const reagentRows = stock.map(item =>
    row(escape(item.name), item.added, item.removed, item.added - item.removed));
  const history = weeks.slice().reverse().map(({ entry, transactions }) =>
    '<details><summary>' + escape(entry.name) + '</summary><ul>' +
    transactions.map(({ name, quantity, source }) => '<li>' + (quantity > 0 ? '+' : '') +
      quantity + ' ' + escape(name) + (source ? ' (from ' + escape(source) + ')' : '') + '</li>').join('') + '</ul></details>').join('');

  return '<h1>Ledger</h1><p>Recorded campaign totals from Y1 Spring Week 01.</p>' +
    '<h2>Silver</h2><p><strong>Recorded balance: ' + balance + ' silver</strong></p>' +
    '<p>The Raven Loft purchase in Summer Week 01 has no price recorded in that entry, so its cost is pending.</p>' +
    table(['Week', 'Gained', 'Spent', 'Balance'], silverRows) +
    '<h2>Unlimited Supplies</h2><p>Uses recorded from these upgrades are counted here and leave pantry stock intact.</p>' +
    table(['Reagent', 'Source', 'Available', 'Used'], supplyRows) +
    '<h2>Reagents</h2><p>Removed includes brewing, losses, and gifts. Negative stock marks a gap in the recorded quantities. Reagents are totalled by name across star ratings.</p>' +
    table(['Reagent', 'Added', 'Removed', 'Recorded stock'], reagentRows) +
    '<h2>Weekly transactions</h2>' + history;
}
