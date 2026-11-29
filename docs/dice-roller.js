const dieTypes = [4, 6, 8, 10, 12, 20, 100];
const roll = sides => 1 + Math.floor(Math.random() * sides);

export function renderDiceRoller(container) {
  const dice = [];
  container.innerHTML = `
    <h2 id="dice-roller-title">Dice roller</h2>
    <p>Click a die to roll it. Click a result to remove that die.</p>
    <div class="dice-buttons" aria-label="Dice to add">
      ${dieTypes.map(sides => `<button type="button" data-sides="${sides}" aria-label="Roll a d${sides}">d${sides}</button>`).join('')}
    </div>
    <div class="dice-results" aria-label="Rolled dice"></div>
    <div class="dice-controls">
      <label>Modifier <input type="number" step="1" value="0"></label>
      <button type="button" data-reroll>Reroll all</button>
      <button type="button" data-clear>Clear</button>
      <output aria-live="polite" aria-atomic="true"></output>
    </div>`;

  const results = container.querySelector('.dice-results');
  const modifier = container.querySelector('input');
  const total = container.querySelector('output');
  const reroll = container.querySelector('[data-reroll]');
  const clear = container.querySelector('[data-clear]');

  function updateTotal() {
    const adjustment = Number.isSafeInteger(modifier.valueAsNumber) ? modifier.valueAsNumber : 0;
    const sum = dice.reduce((subtotal, die) => subtotal + die.value, adjustment);
    total.textContent = `Total ${sum}`;
    clear.disabled = !dice.length && !adjustment;
  }

  function updateResults() {
    results.innerHTML = dice.map(({ sides, value }, index) => `
      <button type="button" data-remove="${index}" aria-label="Remove d${sides} showing ${value}">
        <strong>${value}</strong><small>d${sides}</small>
      </button>`).join('');
    reroll.disabled = !dice.length;
    updateTotal();
  }

  container.querySelectorAll('[data-sides]').forEach(button => {
    button.addEventListener('click', () => {
      const sides = Number(button.dataset.sides);
      dice.push({ sides, value: roll(sides) });
      updateResults();
    });
  });

  results.addEventListener('click', event => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    const index = Number(button.dataset.remove);
    dice.splice(index, 1);
    updateResults();
    (results.children[Math.min(index, dice.length - 1)] || container.querySelector('[data-sides]')).focus();
  });

  modifier.addEventListener('input', updateTotal);
  reroll.addEventListener('click', () => {
    dice.forEach(die => { die.value = roll(die.sides); });
    updateResults();
  });
  clear.addEventListener('click', () => {
    dice.length = 0;
    modifier.value = 0;
    updateResults();
    container.querySelector('[data-sides]').focus();
  });
  updateResults();
}
