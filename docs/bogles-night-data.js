// Bogle’s Night, ailment tables and reagent reference, pp. 9–17.
const BOGLES_AILMENTS = [
  {
    "tier": "novice",
    "name": "Mad Ideas",
    "timer": 6,
    "tags": [
      {
        "t": "SENSES",
        "s": 1
      },
      {
        "t": "MAGIC",
        "s": 1
      }
    ],
    "desc": "The patient is obsessed with unsettling experiments.",
    "consequence": "Their experiment triggers an Intermediate ailment in them or a bystander. Lose 1 Reputation.",
    "card": "A–3"
  },
  {
    "tier": "novice",
    "name": "Mind Controlled",
    "timer": 6,
    "tags": [
      {
        "t": "SENSES",
        "s": 1
      },
      {
        "t": "CURSE",
        "s": 1
      }
    ],
    "desc": "A vampire has taken control of the patient.",
    "consequence": "They obey the vampire. Decide what they are made to do. Lose 1 Reputation.",
    "card": "4–6"
  },
  {
    "tier": "novice",
    "name": "Drunk",
    "timer": 8,
    "tags": [
      {
        "t": "BLOOD",
        "s": 1
      },
      {
        "t": "COLD",
        "s": 1
      },
      {
        "t": "SENSES",
        "s": 2
      }
    ],
    "desc": "A vampire encounter has left the patient pale, cold and dizzy.",
    "consequence": "They run away with the vampire. Write what follows.",
    "card": "7–9"
  },
  {
    "tier": "novice",
    "name": "Sweetly Sick",
    "timer": 4,
    "tags": [
      {
        "t": "STOMACH",
        "s": 1
      },
      {
        "t": "TEETH",
        "s": 1
      }
    ],
    "desc": "Too many sweets have left the patient with a stomachache and sore teeth.",
    "consequence": "They go to the Doctor. Lose 1 Reputation.",
    "card": "10–Q"
  },
  {
    "tier": "novice",
    "name": "The Shrinkies",
    "timer": 6,
    "tags": [
      {
        "t": "MAGIC",
        "s": 2
      },
      {
        "t": "BONES",
        "s": 1
      }
    ],
    "desc": "The patient shrinks to the size of a mouse.",
    "consequence": "They disappear into the cottage walls. Decide what happens on their adventure and whether they return.",
    "card": "K"
  },
  {
    "tier": "inter",
    "name": "Invisible",
    "timer": 6,
    "tags": [
      {
        "t": "CURSE",
        "s": 2
      },
      {
        "t": "SKIN",
        "s": 3
      }
    ],
    "desc": "The patient is physically present but cannot be seen.",
    "consequence": "They leave in despair. Lose 2 Reputation.",
    "card": "A–3"
  },
  {
    "tier": "inter",
    "name": "Lost Love",
    "timer": 6,
    "tags": [
      {
        "t": "SPIRIT",
        "s": 2
      },
      {
        "t": "MOOD",
        "s": 2
      }
    ],
    "desc": "A spirit mistakes you for a lost love reborn.",
    "consequence": "It spends half your Silver staging a wedding at the cottage. Decide how you handle it.",
    "card": "4–6"
  },
  {
    "tier": "inter",
    "name": "Possessed",
    "timer": 4,
    "tags": [
      {
        "t": "SPIRIT",
        "s": 3
      }
    ],
    "desc": "A spirit has taken over the patient to prolong its time among the living.",
    "consequence": "The spirit goes on a spree. Write how the patient recovers. Lose 1 Reputation.",
    "card": "7–9"
  },
  {
    "tier": "inter",
    "name": "A Terrible Fright",
    "timer": 6,
    "tags": [
      {
        "t": "MOOD",
        "s": 2
      },
      {
        "t": "NERVES",
        "s": 2
      }
    ],
    "desc": "Something terrifying has made the patient ill.",
    "consequence": "They run off screaming. Decide whether anyone finds them. Lose 1 Reputation.",
    "card": "10–Q"
  },
  {
    "tier": "inter",
    "name": "Getting a Life",
    "timer": 4,
    "tags": [
      {
        "t": "MAGIC",
        "s": 3
      },
      {
        "t": "SENSES",
        "s": 3
      }
    ],
    "desc": "The patient is determined to create life with magic or strange science.",
    "consequence": "They create a frightening, intelligent being. Treat it as Wrong Form or help it adjust to life.",
    "card": "K"
  },
  {
    "tier": "advanced",
    "name": "Ghosted",
    "timer": 6,
    "tags": [
      {
        "t": "SPIRIT",
        "s": 3
      },
      {
        "t": "CURSE",
        "s": 2
      }
    ],
    "desc": "The patient has become a ghost before their time.",
    "consequence": "They haunt the village until next Bogle’s Night. Lose 3 Reputation.",
    "card": "A–3"
  },
  {
    "tier": "advanced",
    "name": "Lycanthropy",
    "timer": 6,
    "tags": [
      {
        "t": "HAIR",
        "s": 3
      },
      {
        "t": "CURSE",
        "s": 3
      },
      {
        "t": "BLOOD",
        "s": 3
      }
    ],
    "desc": "A werewolf bite has brought on rapid hair growth and a fixation with the moon.",
    "consequence": "They join the monsters at the Manor. Lose 5 Reputation.",
    "card": "4–6"
  },
  {
    "tier": "advanced",
    "name": "Called Upon",
    "timer": 6,
    "tags": [
      {
        "t": "SENSES",
        "s": 3
      },
      {
        "t": "SPIRIT",
        "s": 3
      },
      {
        "t": "MOOD",
        "s": 2
      }
    ],
    "desc": "Music from the Other World is drawing the patient through its gate.",
    "consequence": "They cross over. A king drawn while exploring the Other World can let you rescue them before it closes.",
    "card": "7–9"
  },
  {
    "tier": "advanced",
    "name": "All Dolled Up",
    "timer": 6,
    "tags": [
      {
        "t": "CURSE",
        "s": 3
      },
      {
        "t": "MAGIC",
        "s": 3
      },
      {
        "t": "SKIN",
        "s": 2
      }
    ],
    "desc": "The patient’s mind is trapped in a doll.",
    "consequence": "They must adapt to living in the doll. Lose 3 Reputation.",
    "card": "10–Q"
  },
  {
    "tier": "advanced",
    "name": "Haunting Past",
    "timer": 8,
    "tags": [
      {
        "t": "MOOD",
        "s": 3
      },
      {
        "t": "CURSE",
        "s": 3
      },
      {
        "t": "SPIRIT",
        "s": 3
      }
    ],
    "desc": "The patient’s regrets are taking physical form.",
    "consequence": "They meet a poetic fate. No Reputation loss.",
    "card": "K"
  },
  {
    "tier": "expert",
    "name": "Lost Their Head",
    "timer": 6,
    "tags": [
      {
        "t": "CURSE",
        "s": 3
      },
      {
        "t": "NERVES",
        "s": 3
      },
      {
        "t": "DEHYDRATION",
        "s": 3
      }
    ],
    "desc": "The Headless Rider’s curse has passed to the patient.",
    "consequence": "Add Missing Head (Joker) to the reagent list for any locale. Lose 2 Reputation per ailment until it is found.",
    "card": "A–3"
  },
  {
    "tier": "expert",
    "name": "Vampirism",
    "timer": 6,
    "tags": [
      {
        "t": "CURSE",
        "s": 3
      },
      {
        "t": "BLOOD",
        "s": 3
      },
      {
        "t": "TEETH",
        "s": 3
      }
    ],
    "desc": "A new vampire is having second thoughts.",
    "consequence": "They return to the Manor as a vampire. Lose 4 Reputation.",
    "card": "4–6"
  },
  {
    "tier": "expert",
    "name": "Something To Reflect On",
    "timer": 6,
    "tags": [
      {
        "t": "CURSE",
        "s": 3
      },
      {
        "t": "SPIRIT",
        "s": 3
      },
      {
        "t": "MAGIC",
        "s": 3
      }
    ],
    "desc": "The patient has traded places with their reflection.",
    "consequence": "The reflection prevents the patient from returning. Lose 4 Reputation.",
    "card": "7–9"
  },
  {
    "tier": "expert",
    "name": "Resurrection",
    "timer": 10,
    "tags": [],
    "desc": "An optional attempt to bring someone back from death.",
    "consequence": "The deceased stays dead if you fail.",
    "extra": "Challenge Death as described in the expansion. Death draws three cards. Draw one card, or two if you stake something of your own. Highest card wins.",
    "requires": [
      "Golden Bark",
      "Borrowed Time",
      "Water of Life"
    ],
    "card": "10–Q"
  },
  {
    "tier": "expert",
    "name": "Wicked Streak",
    "timer": 12,
    "tags": [
      {
        "t": "WART",
        "s": 3
      },
      {
        "t": "SKIN",
        "s": 3
      },
      {
        "t": "SENSES",
        "s": 3
      },
      {
        "t": "MOOD",
        "s": 3
      },
      {
        "t": "CURSE",
        "s": 3
      }
    ],
    "desc": "This ailment affects your witch as Bogle’s Night approaches.",
    "consequence": "Disappear with the Manor as a Wicked Witch, or flee the witches trying to cure you. See the Expert Ailments rules for the pursuit and Reputation loss.",
    "card": "K"
  }
];

const BOGLES_REAGENTS = [
  {
    "name": "Weaver’s Silk",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Dark Woods",
        1
      ],
      [
        "Forest",
        13
      ],
      [
        "Dungeon",
        13
      ]
    ],
    "effects": "[WOUND]"
  },
  {
    "name": "Spider Hairs",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Dark Woods",
        7
      ]
    ],
    "effects": "CRUSHED [RASH] or [SLEEP]",
    "flavour": "Gain one if Alert reaches 5 and you are chased out."
  },
  {
    "name": "A Feeling of Dread",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Dark Woods",
        6
      ]
    ],
    "effects": "DISTILLED [MOOD]",
    "wand": true
  },
  {
    "name": "Black Water",
    "type": "WATER",
    "book": "bogles",
    "stars": 1,
    "locales": [
      [
        "Dark Woods",
        2
      ]
    ],
    "effects": "RAW [HOT] and [INFECTION], or [BURN]"
  },
  {
    "name": "Weaver’s Husk",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Dark Woods",
        9
      ]
    ],
    "effects": "CRUSHED spore-ridden chitin for [GHOUL]"
  },
  {
    "name": "Strand of Fate",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Dark Woods",
        13
      ]
    ],
    "effects": "Undo an ailment consequence. Collect once per season.",
    "wand": true
  },
  {
    "name": "Night Mare Hair",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Dark Woods",
        10
      ]
    ],
    "effects": "CRUSHED [MOOD][CURSE]"
  },
  {
    "name": "Golden Bark",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Other World",
        5
      ]
    ],
    "effects": "Required for Resurrection",
    "flavour": "Collecting it costs a life in the Other World."
  },
  {
    "name": "Water of Life",
    "type": "WATER",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Other World",
        3
      ]
    ],
    "effects": "BOILED [SPIRIT] · Required for Resurrection",
    "flavour": "A patient who drinks it feels drawn to the Other World when the veil thins."
  },
  {
    "name": "Borrowed Time",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Other World",
        12
      ]
    ],
    "effects": "Extend the timer by any amount · Required for Resurrection",
    "flavour": "Draw to see whose life is shortened: hearts, a close villager; diamonds, a locale character; clubs, a stranger; spades, you."
  },
  {
    "name": "Creepy Reagent",
    "type": "MADE",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Manor",
        11
      ],
      [
        "Assistant",
        "Benefit"
      ]
    ],
    "effects": "Treats any tag",
    "poison": 3,
    "types": [
      "MADE",
      "PLANT",
      "ANIMAL",
      "MAGIC"
    ]
  },
  {
    "name": "Hair of the Wolf",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Manor",
        3
      ]
    ],
    "effects": "BOILED [HAIR] · CAUSES [MOOD]"
  },
  {
    "name": "Skeleton Dust",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Dungeon",
        5
      ],
      [
        "Manor",
        4
      ]
    ],
    "effects": "CRUSHED [TEETH][BONES][HAIR]"
  },
  {
    "name": "Ghost Goo",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Dungeon",
        6
      ],
      [
        "Strange",
        6
      ],
      [
        "Manor",
        6
      ]
    ],
    "effects": "BOILED [SPIRIT][CURSE]",
    "seasonal": "-2 Winter"
  },
  {
    "name": "Vampire Venom",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Dungeon",
        10
      ],
      [
        "Manor",
        8
      ]
    ],
    "effects": "DISTILLED [CURSE] · RAW [PAIN][MOOD]"
  },
  {
    "name": "Darkwater",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Dungeon",
        7
      ],
      [
        "Strange",
        1
      ],
      [
        "Village",
        13
      ],
      [
        "Manor",
        6
      ]
    ],
    "effects": "RAW [COUGH][HOT][MAGIC] · CAUSES [SLEEP]",
    "sweet": 3
  },
  {
    "name": "Swamp Stuff",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Manor",
        5
      ]
    ],
    "effects": "BOILED [STOMACH] or [INFECTION]",
    "poison": 1
  },
  {
    "name": "Raven Feather",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 3,
    "locales": [
      [
        "Manor",
        9
      ],
      [
        "Dungeon",
        10
      ],
      [
        "Village",
        13
      ]
    ],
    "effects": "RAW [SENSES]"
  },
  {
    "name": "Gargoyle Grime",
    "type": "PLANT",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Manor",
        8
      ],
      [
        "Dungeon",
        10
      ]
    ],
    "effects": "BOILED [WART][RASH]"
  },
  {
    "name": "Spectral Snacks",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 1,
    "locales": [
      [
        "Manor",
        2
      ]
    ],
    "effects": "Can also be given as a Treat to Guisers",
    "sweet": 1
  },
  {
    "name": "Suspicious Sand",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Manor",
        9
      ]
    ],
    "effects": "Choose its treatment tag after spending one Downtime segment researching it"
  },
  {
    "name": "Fresh Blood",
    "type": "ANIMAL",
    "book": "bogles",
    "stars": 1,
    "locales": [
      [
        "Manor",
        2
      ]
    ],
    "effects": "RAW [BLOOD]"
  },
  {
    "name": "Eerie Laughter",
    "type": "MAGIC",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Manor",
        8
      ]
    ],
    "effects": "RAW [MOOD]",
    "wand": true
  },
  {
    "name": "Creeper Ivy",
    "type": "PLANT",
    "book": "bogles",
    "stars": 1,
    "locales": [
      [
        "Manor",
        1
      ],
      [
        "Dark Woods",
        5
      ]
    ],
    "effects": "CRUSHED [NERVES]"
  },
  {
    "name": "Wall Poultry",
    "type": "MADE",
    "book": "bogles",
    "stars": 2,
    "locales": [
      [
        "Manor",
        10
      ]
    ],
    "effects": "CRUSHED [COUGH][STOMACH][BLOOD]"
  }
];
