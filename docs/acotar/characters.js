// Each entry starts with the earliest chapter at which its wording and portrait are safe to show.
// Later versions replace the earlier display while keeping the same card.
const characters = [
  ['feyre', [1, 'Feyre', 'A human huntress who provides for her family.'], [6, 'Feyre', 'A human huntress and painter now staying at a faerie manor.']],
  ['nesta', [1, 'Nesta', 'Feyre’s eldest sister.'], [2, 'Nesta', 'Feyre’s sharp-tongued eldest sister.'], [30, 'Nesta', 'Feyre’s eldest sister. The glamour did not fool her, and she went looking for Feyre.']],
  ['elain', [1, 'Elain', 'Feyre’s middle sister.'], [2, 'Elain', 'Feyre’s middle sister, who loves gardening.']],
  ['father', [2, 'Feyre’s Father', 'A former merchant who walks with a carved wooden cane.']],
  ['mother', [2, 'Feyre’s Mother', 'Feyre promised her dying mother that she would look after the family.']],
  ['isaac', [3, 'Isaac Hale', 'A young farmer from Feyre’s village.']],
  ['wolf', [1, 'Grey Wolf', 'An unusually large wolf Feyre encounters while hunting.'], [6, 'Andras', 'A faerie warrior Feyre encountered in wolf form.']],
  ['tomas', [2, 'Tomas Mandray', 'The woodcutter’s son whom Nesta hopes to marry.']],
  ['clare', [2, 'Clare Beddor', 'A girl from the village who tells Nesta that Tomas might propose.']],
  ['acolyte', [3, 'Children of the Blessed Acolyte', 'A dark-haired young woman in pale robes and silver bell bracelets who approaches the sisters at the market.']],
  ['mercenary', [3, 'The Mercenary', 'The woman who buys Feyre’s pelts and warns her about faeries crossing the Wall.']],
  ['beast', [4, 'The Beast', 'An antlered beast that appears at the family’s cottage.'], [6, 'The Golden-Masked Fae’s Beast Form', 'The shape Feyre’s captor takes when he arrives at the cottage.'], [7, 'Tamlin’s Beast Form', 'Tamlin can change into an antlered beast.']],
  ['tamlin', [6, 'The Golden-Masked Fae', 'The green-eyed fae who brings Feyre to his manor.'], [7, 'Tamlin', 'The golden-haired fae who wears a gold mask and lives at the manor.'], [14, 'Tamlin', 'High Lord of the Spring Court. Look for the gold mask.']],
  ['lucien', [6, 'Lucien', 'The red-haired emissary and adviser at the manor. Look for the copper fox mask and gold eye.'], [18, 'Lucien', 'Tamlin’s emissary and adviser, originally from the Autumn Court. Look for the copper fox mask and gold eye.']],
  ['alis', [6, 'Alis', 'A manor servant who helps Feyre settle in. She wears a copper bird mask.'], [28, 'Alis', 'A Spring Court manor servant in a copper bird mask. She has two nephews.']],
  ['bogge', [10, 'The Bogge', 'A presence Feyre and Lucien encounter in the woods.']],
  ['puca', [11, 'The Puca', 'A creature that can mimic what someone longs to see.']],
  ['suriel', [14, 'The Suriel', 'An ancient faerie Feyre traps to ask about Prythian.']],
  ['king', [14, 'King of Hybern', 'The ruler of Hybern, an island west of Prythian. The Suriel mentions him.']],
  ['naga', [15, 'Naga', 'Dark-scaled, serpentlike faeries with claws and forked tongues.']],
  ['winged', [17, 'The Summer Court Faerie', 'An unnamed faerie from the Summer Court brought to the manor.']],
  ['attor', [19, 'The Attor', 'A sinister winged faerie.'], [32, 'The Attor', 'A winged faerie who serves Amarantha.']],
  ['rhys', [21, 'The Stranger at Calanmai', 'A dark-haired High Fae stranger Feyre meets at the bonfire celebration.'], [26, 'Rhysand', 'High Lord of the Night Court. Feyre first met him at Calanmai.']],
  ['amarantha', [26, 'Amarantha', 'A powerful faerie whom Rhysand mentions during his visit.'], [32, 'Amarantha', 'A former general of Hybern whose influence reaches across Prythian.']],
  ['nephews', [28, 'Alis’s Nephews', 'Two boys Alis wants to spend time with. The book leaves them unnamed.']],
  ['jurian', [32, 'Jurian', 'A human commander during the war against the fae.']],
  ['clythia', [32, 'Clythia', 'Amarantha’s sister, who fought in the war alongside her.']],
  ['wyrm', [36, 'The Middengard Wyrm', 'A huge burrowing worm Feyre faces in her first trial.']],
  ['servant-one', [39, 'First Shadow Servant', 'One of two shadowy Night Court attendants. She is unnamed here.']],
  ['servant-two', [39, 'Second Shadow Servant', 'One of two shadowy Night Court attendants. She is unnamed here.']],
  ['prisoner', [39, 'Summer Court Prisoner', 'An unnamed Summer Court faerie brought before Amarantha.']],
  ['summer', [39, 'Summer Court High Lord', 'The ruler of the Summer Court, identified by his title.']],
  ['autumn', [18, 'Autumn Court High Lord', 'Lucien’s father, identified by his title.']],
  ['winter', [45, 'Winter Court High Lord', 'The ruler of the Winter Court, identified by his title.']],
  ['day', [45, 'Day Court High Lord', 'The ruler of the Day Court, identified by his title.']],
  ['dawn', [45, 'Dawn Court High Lord', 'The ruler of the Dawn Court, identified by his title.']],
];

function visibleCharacters(chapter) {
  return characters.flatMap(([image, ...versions]) => {
    const version = versions.findLast(([introduced]) => introduced <= chapter);
    return version ? [{ image, introduced: versions[0][0], updated: version[0], name: version[1], description: version[2] }] : [];
  }).sort((a, b) => a.introduced - b.introduced);
}
