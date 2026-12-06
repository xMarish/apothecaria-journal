const lastChapter = 46;
const storageKey = 'acotar-book1-chapter';
const chapterSelect = document.querySelector('#chapter');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const progress = document.querySelector('#progress');
const search = document.querySelector('#search');
const cards = document.querySelector('#cards');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');

for (let chapter = 0; chapter <= lastChapter; chapter++) {
  chapterSelect.add(new Option(chapter ? `Chapter ${chapter}` : 'Before chapter 1', chapter));
}

try {
  const saved = Number(localStorage.getItem(storageKey));
  if (Number.isInteger(saved) && saved >= 0 && saved <= lastChapter) chapterSelect.value = saved;
} catch { /* The chapter selector also works when browser storage is disabled. */ }

function render() {
  const chapter = Number(chapterSelect.value);
  const query = search.value.trim().toLocaleLowerCase();
  const entries = visibleCharacters(chapter).filter(entry => entry.name.toLocaleLowerCase().includes(query));
  previous.disabled = chapter === 0;
  next.disabled = chapter === lastChapter;
  progress.value = chapter;
  count.textContent = chapter ? `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} through chapter ${chapter}` : '';
  empty.hidden = entries.length > 0;
  empty.textContent = chapter ? 'No revealed character names match your search.' : 'Choose a finished chapter to start revealing portraits.';
  cards.replaceChildren(...entries.map(({ image, name, description, introduced, updated }) => {
    const card = document.createElement('article');
    const portrait = document.createElement('img');
    portrait.alt = '';
    portrait.loading = 'lazy';
    portrait.src = `portraits/${image}.webp`;
    const details = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = name;
    const note = document.createElement('p');
    note.textContent = description;
    const badge = document.createElement('small');
    badge.textContent = updated === introduced ? `Introduced · Ch. ${introduced}` : `Details updated · Ch. ${updated}`;
    details.append(heading, note, badge);
    card.append(portrait, details);
    return card;
  }));
}

function setChapter(value) {
  chapterSelect.value = Math.max(0, Math.min(lastChapter, value));
  search.value = '';
  try { localStorage.setItem(storageKey, chapterSelect.value); } catch { /* Storage is optional. */ }
  render();
}

chapterSelect.addEventListener('change', () => setChapter(Number(chapterSelect.value)));
previous.addEventListener('click', () => setChapter(Number(chapterSelect.value) - 1));
next.addEventListener('click', () => setChapter(Number(chapterSelect.value) + 1));
search.addEventListener('input', render);
render();
