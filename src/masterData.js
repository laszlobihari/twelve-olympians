const masterData = [
  {
    id: "zeus",
    name: "Zeus",
    title: "King of the Gods | God of the Sky and Thunder",
    category: "God",
    description:
      "Zeus is the supreme ruler of Mount Olympus and the most powerful of the Greek gods. Armed with his thunderbolt, he governs the sky and maintains order among gods and mortals. Known for his numerous love affairs, Zeus fathered many of Greek mythology's greatest heroes, including Heracles and Perseus.",
    image: "/pictures/zeus.jpg",
    relatedEntries: ["hera", "cronus", "heracles", "mount-olympus"],
  },
  {
    id: "hera",
    name: "Hera",
    title: "Queen of the Gods | Goddess of Marriage and Family",
    category: "Goddess",
    description:
      "Hera is the queen of Mount Olympus and the wife of Zeus. As the goddess of marriage, she protects married women and the sacred bonds of family. Despite her divine authority, Hera is notorious for her jealousy and relentless persecution of Zeus's lovers and their children, particularly the hero Heracles.",
    image: "/pictures/hera.jpg",
    relatedEntries: ["zeus", "heracles", "hephaestus", "jason"],
  },
  {
    id: "poseidon",
    name: "Poseidon",
    title: "God of the Sea, Earthquakes and Horses",
    category: "God",
    description:
      "Poseidon is the powerful ruler of the seas and brother of Zeus and Hades. Wielding his mighty trident, he can summon devastating storms and earthquakes. Known for his unpredictable temper, Poseidon famously tormented the hero Odysseus for years after he blinded the Cyclops Polyphemus, Poseidon's son.",
    image: "/pictures/poseidon.jpg",
    relatedEntries: ["odysseus", "polyphemus", "athena", "hades"],
  },
  {
    id: "demeter",
    name: "Demeter",
    title: "Goddess of Agriculture and the Harvest",
    category: "Goddess",
    description:
      "Demeter is the goddess of agriculture, fertility and the harvest, responsible for the growth of crops and the nourishment of humanity. When her daughter Persephone was abducted by Hades, Demeter's grief caused the earth to become barren. Their eventual reunion and separation became a mythological explanation for the changing seasons.",
    image: "/pictures/demeter.jpg",
    relatedEntries: ["persephone", "hades", "hecate", "rhea"],
  },
  {
    id: "athena",
    name: "Athena",
    title: "Goddess of Wisdom and Strategic Warfare",
    category: "Goddess",
    description:
      "Athena is the goddess of wisdom, strategic warfare and craftsmanship. Unlike Ares, she represents discipline, intelligence and calculated victory in battle. According to mythology, Athena was born fully grown and armed from Zeus's head. She became the patron goddess of Athens after defeating Poseidon in a divine contest.",
    image: "/pictures/athena.jpg",
    relatedEntries: ["zeus", "poseidon", "odysseus", "perseus"],
  },
  {
    id: "apollo",
    name: "Apollo",
    title: "God of Music, Prophecy and Healing",
    category: "God",
    description:
      "Apollo is the god of music, prophecy, healing and archery, celebrated for his beauty and artistic talents. The famous Oracle of Delphi delivered prophecies in his name. Twin brother of Artemis, Apollo was also a formidable archer who could bring both disease and healing, demonstrating the dual nature of his divine powers.",
    image: "/pictures/apollo.jpg",
    relatedEntries: ["artemis", "hermes", "achilles", "orpheus"],
  },
  {
    id: "artemis",
    name: "Artemis",
    title: "Goddess of the Hunt and Wilderness",
    category: "Goddess",
    description:
      "Artemis is the goddess of hunting, wild animals and the wilderness, often depicted carrying a bow and accompanied by deer or hunting dogs. Twin sister of Apollo, she fiercely protects her independence and has sworn eternal virginity. Her unforgiving nature is illustrated by the tragic fate of Actaeon, whom she transformed into a stag.",
    image: "/pictures/artemis.jpg",
    relatedEntries: ["apollo", "zeus", "selene", "hecate"],
  },
  {
    id: "ares",
    name: "Ares",
    title: "God of War, Violence and Bloodshed",
    category: "God",
    description:
      "Ares is the god of war, representing the brutality, chaos and bloodlust of battle. Unlike Athena, who favors strategy, Ares embodies the violence of direct confrontation. Despite his fearsome reputation, he frequently suffers humiliating defeats in mythology. He is also famous for his passionate affair with Aphrodite, the goddess of love.",
    image: "/pictures/ares.jpg",
    relatedEntries: ["athena", "aphrodite", "hephaestus", "troy"],
  },
  {
    id: "aphrodite",
    name: "Aphrodite",
    title: "Goddess of Love, Beauty and Desire",
    category: "Goddess",
    description:
      "Aphrodite is the goddess of love, beauty and desire, possessing the power to inspire irresistible passion among gods and mortals alike. According to one famous tradition, she emerged from the sea foam. Her promise to grant Paris the love of Helen helped set in motion the events that led to the Trojan War.",
    image: "/pictures/aphrodite.jpg",
    relatedEntries: ["eros", "ares", "paris", "helen"],
  },
  {
    id: "hephaestus",
    name: "Hephaestus",
    title: "God of Fire, Metalworking and Craftsmanship",
    category: "God",
    description:
      "Hephaestus is the divine blacksmith of Mount Olympus, renowned for his extraordinary craftsmanship and mastery of fire and metal. Despite being physically disabled and rejected by his mother Hera in some traditions, he created magnificent weapons and armor for gods and heroes, including the famous shield of Achilles.",
    image: "/pictures/hephaestus.jpg",
    relatedEntries: ["hera", "aphrodite", "achilles", "prometheus"],
  },
  {
    id: "hermes",
    name: "Hermes",
    title: "Messenger of the Gods | God of Trade and Travelers",
    category: "God",
    description:
      "Hermes is the swift-footed messenger of the gods and protector of travelers, merchants and thieves. Recognizable by his winged sandals and herald's staff, he moves freely between Olympus, Earth and the Underworld. Famous for his cunning, Hermes stole Apollo's cattle while still an infant and later reconciled with him through the gift of a lyre.",
    image: "/pictures/hermes.jpg",
    relatedEntries: ["apollo", "perseus", "pan", "underworld"],
  },
  {
    id: "dionysus",
    name: "Dionysus",
    title: "God of Wine, Festivity and Theatre",
    category: "God",
    description:
      "Dionysus is the god of wine, festivity, theatre and ecstatic celebration. Born to Zeus and the mortal Semele, he is famous for his unusual second birth from Zeus's thigh. His followers participated in wild religious rituals, and his myths reveal both the liberating joy and dangerous madness associated with his divine influence.",
    image: "/pictures/dionysus.jpg",
    relatedEntries: ["zeus", "hera", "pan", "theseus"],
  },
  {
    id: "hades",
    name: "Hades",
    title: "Ruler of the Underworld",
    category: "God",
    description:
      "Hades is the ruler of the realm of the dead and brother of Zeus and Poseidon. After the defeat of the Titans, he received the Underworld as his domain. His abduction of Persephone provoked Demeter's grief and led to an agreement governing her return to the living world. Although feared by mortals, Hades is not the personification of evil or death itself.",
    image: "/pictures/hades.jpg",
    relatedEntries: ["persephone", "demeter", "underworld", "cerberus"],
  },
  {
    id: "persephone",
    name: "Persephone",
    title: "Queen of the Underworld",
    category: "Goddess",
    description:
      "Persephone is the daughter of Zeus and Demeter and the queen of the Underworld. Abducted by Hades, she ate pomegranate seeds that bound her to his realm for part of each year. Her periodic return to her mother is associated with the renewal of vegetation. As queen of the dead, she also appears in myths involving heroes who descend into the Underworld.",
    image: "./pictures/persephone.jpg",
    relatedEntries: ["demeter", "hades", "hecate", "underworld"],
  },
  {
    id: "hestia",
    name: "Hestia",
    title: "Goddess of the Hearth and Home",
    category: "Goddess",
    description:
      "Hestia is the goddess of the hearth, domestic life and the sacred fire of the community. A daughter of Cronus and Rhea, she belongs to the first generation of Olympian deities. She rejected the advances of Apollo and Poseidon and remained a virgin. Unlike many gods, Hestia rarely participates in dramatic myths, but her worship was central to everyday Greek religious life.",
    image: "/pictures/hestia.jpg",
    relatedEntries: ["rhea", "cronus", "apollo", "poseidon"],
  },
  {
    id: "eros",
    name: "Eros",
    title: "God of Love and Desire",
    category: "God",
    description:
      "Eros embodies the power of attraction and desire. In Hesiod's account of creation, he is one of the earliest divine beings, while later traditions commonly portray him as a youthful son or companion of Aphrodite. His arrows inspire love in gods and mortals. The later tale of Cupid and Psyche explores the difficulties and transformative power of love.",
    image: "/pictures/eros.jpg",
    relatedEntries: ["aphrodite", "ares", "gaia", "zeus"],
  },
  {
    id: "helios",
    name: "Helios",
    title: "God of the Sun",
    category: "God",
    description:
      "Helios is the divine personification of the sun, crossing the heavens each day in a radiant chariot. As a celestial witness, he sees events hidden from other gods, including the abduction of Persephone. In the Odyssey, his sacred cattle are killed by Odysseus's companions, bringing disaster upon their voyage. He is the brother of Selene and Eos.",
    image: "/pictures/helios.jpg",
    relatedEntries: ["selene", "odysseus", "persephone", "apollo"],
  },
  {
    id: "selene",
    name: "Selene",
    title: "Goddess of the Moon",
    category: "Goddess",
    description:
      "Selene is the personification of the moon and the sister of Helios and Eos. She travels across the night sky, often depicted driving a chariot or wearing a lunar crescent. Her most famous myth concerns her love for the beautiful Endymion, who remains in perpetual sleep in several versions of the story. Later traditions sometimes associate her with Artemis and Hecate.",
    image: "/pictures/selene.jpg",
    relatedEntries: ["helios", "artemis", "hecate", "zeus"],
  },
  {
    id: "hecate",
    name: "Hecate",
    title: "Goddess of Magic and Crossroads",
    category: "Goddess",
    description:
      "Hecate is a goddess associated with crossroads, torches, magic and boundaries between worlds. In the Homeric Hymn to Demeter, she hears Persephone's cries and helps Demeter seek her daughter. She subsequently becomes Persephone's companion. Later art often represents Hecate in triple form, and her associations with ghosts and the night become particularly prominent.",
    image: "/pictures/hecate.jpg",
    relatedEntries: ["demeter", "persephone", "selene", "underworld"],
  },
  {
    id: "pan",
    name: "Pan",
    title: "God of the Wild and Shepherds",
    category: "God",
    description:
      "Pan is the rustic god of shepherds, flocks and wild mountain landscapes, commonly depicted with goat legs and horns. In a prominent tradition he is the son of Hermes. His pursuit of the nymph Syrinx explains the origin of the reed pipes that bear his name. His sudden frightening cries are associated with the origin of the word panic.",
    image: "/pictures/pan.avif",
    relatedEntries: ["hermes", "dionysus", "apollo", "eros"],
  },
  {
    id: "cronus",
    name: "Cronus",
    title: "The Overthrown King of the Titans",
    category: "Titan",
    description:
      "Cronus is the Titan who overthrew his father Uranus and ruled before the Olympian gods. Fearing a prophecy that one of his children would overthrow him, he swallowed them at birth. Rhea saved Zeus by substituting a stone, and Zeus eventually freed his siblings and defeated the Titans. Cronus is distinct from Chronos, the personification of time, although later traditions sometimes associate them.",
    image: "/pictures/cronus.jpg",
    relatedEntries: ["rhea", "zeus", "gaia", "hades"],
  },
  {
    id: "rhea",
    name: "Rhea",
    title: "Mother of the Olympian Gods",
    category: "Titaness",
    description:
      "Rhea is a Titaness, daughter of Gaia and Uranus, and the wife of Cronus. She gave birth to Hestia, Demeter, Hera, Hades, Poseidon and Zeus. To protect her youngest child from Cronus, she concealed Zeus and gave her husband a wrapped stone instead. Her intervention made possible the overthrow of the Titans and the rise of the Olympian gods.",
    image: "/pictures/rhea.jpg",
    relatedEntries: ["cronus", "gaia", "zeus", "hestia"],
  },
  {
    id: "prometheus",
    name: "Prometheus",
    title: "Bringer of Fire to Humanity",
    category: "Titan",
    description:
      "Prometheus is a Titan renowned for his intelligence and sympathy for humanity. After a dispute with Zeus over sacrifice, he stole fire for mortals. Zeus punished him by having him bound, where an eagle repeatedly consumed his regenerating liver. Heracles eventually freed him. The myth explores the relationship between divine authority, human ingenuity and suffering.",
    image: "/pictures/prometheus.jpg",
    relatedEntries: ["zeus", "heracles", "hephaestus", "pandoras-jar"],
  },
  {
    id: "gaia",
    name: "Gaia",
    title: "Primordial Goddess of the Earth",
    category: "Primordial Goddess",
    description:
      "Gaia is the primordial personification of the Earth and one of the earliest beings in Hesiod's Theogony. She brought forth Uranus and became the mother of the Titans, among other divine beings. She aided Cronus in overthrowing Uranus and later helped Rhea protect Zeus. Her myths connect the origins of the cosmos with successive struggles for divine sovereignty.",
    image: "/pictures/gaia.jpg",
    relatedEntries: ["cronus", "rhea", "zeus", "eros"],
  },
  {
    id: "heracles",
    name: "Heracles",
    title: "Hero of the Twelve Labours",
    category: "Hero",
    description:
      "Heracles, known to the Romans as Hercules, is the son of Zeus and the mortal Alcmene. Renowned for extraordinary strength, he undertook twelve labours in the service of Eurystheus, including defeating the Hydra and bringing Cerberus from the Underworld. His life was marked by Hera's hostility, hardship and redemption. After his death, he was granted immortality in a prominent tradition.",
    image: "/pictures/heracles.jpg",
    relatedEntries: ["zeus", "hera", "hydra", "cerberus"],
  },
  {
    id: "theseus",
    name: "Theseus",
    title: "Slayer of the Minotaur",
    category: "Hero",
    description:
      "Theseus is the legendary Athenian hero who traveled to Crete to confront the Minotaur. With the help of Ariadne and her thread, he escaped the Labyrinth after killing the creature. His parentage varies between traditions involving Aegeus and Poseidon. Theseus was also associated with the unification of Attica and the legendary history of Athens.",
    image: "/pictures/theseus.jpg",
    relatedEntries: ["minotaur", "labyrinth", "poseidon", "heracles"],
  },
  {
    id: "perseus",
    name: "Perseus",
    title: "Slayer of Medusa",
    category: "Hero",
    description:
      "Perseus is the son of Zeus and Danae, sent on a seemingly impossible mission to obtain Medusa's head. With divine assistance from Athena and Hermes, he overcame the Gorgon without looking directly at her. Pegasus emerged following Medusa's death. Perseus later rescued Andromeda from a sea monster and became an important ancestor of Heracles.",
    image: "/pictures/perseus.jpg",
    relatedEntries: ["medusa", "athena", "hermes", "pegasus"],
  },
  {
    id: "jason",
    name: "Jason",
    title: "Leader of the Argonauts",
    category: "Hero",
    description:
      "Jason led the Argonauts aboard the Argo in search of the Golden Fleece, hoping to reclaim his rightful inheritance from Pelias. In Colchis, Medea helped him complete dangerous tasks and obtain the treasure. Their later relationship ended in tragedy when Jason sought another marriage. His story combines heroic adventure with the consequences of broken promises.",
    image: "/pictures/jason.jpg",
    relatedEntries: ["golden-fleece", "medea", "hera", "heracles"],
  },
  {
    id: "odysseus",
    name: "Odysseus",
    title: "King of Ithaca and Master of Cunning",
    category: "Hero",
    description:
      "Odysseus is the resourceful king of Ithaca and a central figure in the Trojan War and Homer's Odyssey. Associated with the stratagem of the Trojan Horse, he helped bring about Troy's fall. His journey home lasted ten years, during which he encountered monsters, divine hostility and numerous temptations. Athena frequently assisted him, while Poseidon opposed him after the blinding of Polyphemus.",
    image: "/pictures/odysseus.jpg",
    relatedEntries: ["athena", "poseidon", "polyphemus", "trojan-horse"],
  },
  {
    id: "achilles",
    name: "Achilles",
    title: "Greatest Greek Warrior of the Trojan War",
    category: "Hero",
    description:
      "Achilles is the son of the sea goddess Thetis and the mortal Peleus, and the central warrior of Homer's Iliad. His quarrel with Agamemnon leads him to withdraw from battle until the death of Patroclus drives him back. He defeats Hector and later returns his body to Priam. Traditions outside the Iliad describe Achilles' own death and the vulnerability associated with his heel.",
    image: "/pictures/achilles.jpg",
    relatedEntries: ["hector", "paris", "hephaestus", "troy"],
  },
  {
    id: "hector",
    name: "Hector",
    title: "Defender of Troy",
    category: "Hero",
    description:
      "Hector is the son of Priam and Hecuba and the leading defender of Troy in Homer's Iliad. A devoted husband to Andromache and father to Astyanax, he fights to protect his city and family. After killing Patroclus in battle, he is defeated by Achilles. His funeral concludes the Iliad, emphasizing the human cost of the war.",
    image: "/pictures/hector.jpg",
    relatedEntries: ["achilles", "paris", "helen", "troy"],
  },
  {
    id: "paris",
    name: "Paris",
    title: "Prince of Troy",
    category: "Mortal",
    description:
      "Paris is a Trojan prince whose judgment in a contest between Hera, Athena and Aphrodite helps set the Trojan War in motion. He awards the prize to Aphrodite in exchange for the promise of Helen, whose departure from Sparta provokes a Greek expedition against Troy. In later traditions, Paris plays a role in the death of Achilles.",
    image: "/pictures/paris.jpg",
    relatedEntries: ["aphrodite", "helen", "hector", "achilles"],
  },
  {
    id: "helen",
    name: "Helen",
    title: "The Woman at the Heart of the Trojan War",
    category: "Mortal",
    description:
      "Helen, often described as a daughter of Zeus and Leda, is renowned for her extraordinary beauty. Married to Menelaus of Sparta, she leaves for Troy with Paris in the familiar account of the Trojan War. Ancient sources differ over her willingness and responsibility. Her portrayal in epic and tragedy explores beauty, blame, divine intervention and the suffering caused by war.",
    image: "/pictures/helen.jpg",
    relatedEntries: ["paris", "aphrodite", "troy", "hector"],
  },
  {
    id: "oedipus",
    name: "Oedipus",
    title: "The Tragic King of Thebes",
    category: "Hero",
    description:
      "Oedipus is the legendary king of Thebes who saves the city by solving the Sphinx's riddle. Unaware of his true parentage, he fulfills a prophecy by killing his father Laius and marrying his mother Jocasta. His discovery of the truth brings catastrophe. Sophocles' tragedies explore his fate through questions of knowledge, responsibility and human limitations.",
    image: "/pictures/oedipus.jpg",
    relatedEntries: ["sphinx", "apollo", "zeus", "underworld"],
  },
  {
    id: "orpheus",
    name: "Orpheus",
    title: "The Musician Who Descended into the Underworld",
    category: "Hero",
    description:
      "Orpheus is a legendary musician whose songs could move animals, trees and even the powers of the Underworld. After his wife Eurydice died, he persuaded the rulers of the dead to release her on condition that he not look back before reaching the upper world. He failed at the final moment. Orpheus also appears among the Argonauts in ancient accounts.",
    image: "/pictures/orpheus.jpg",
    relatedEntries: ["hades", "persephone", "underworld", "jason"],
  },
  {
    id: "medea",
    name: "Medea",
    title: "Sorceress of Colchis",
    category: "Mortal",
    description:
      "Medea is a powerful sorceress from Colchis, daughter of King Aeetes and granddaughter of Helios. With her knowledge of magic, she helped Jason obtain the Golden Fleece and escaped with him. In Euripides' tragedy, Jason's decision to marry another woman leads Medea to take devastating revenge. Ancient traditions vary in their accounts of her later life and the fate of her children.",
    image: "/pictures/medea.jpg",
    relatedEntries: ["jason", "golden-fleece", "hecate", "helios"],
  },
  {
    id: "minotaur",
    name: "Minotaur",
    title: "Monster of the Cretan Labyrinth",
    category: "Creature",
    description:
      "The Minotaur is a creature with the body of a man and the head of a bull, born to Pasiphae after a divine punishment involving Poseidon. King Minos confined him within the Labyrinth built by Daedalus. Athens was required to send young people as tribute until Theseus killed the monster and escaped with Ariadne's help.",
    image: "/pictures/minotaur.jpg",
    relatedEntries: ["theseus", "labyrinth", "poseidon", "dionysus"],
  },
  {
    id: "medusa",
    name: "Medusa",
    title: "The Mortal Gorgon",
    category: "Creature",
    description:
      "Medusa is the mortal member of the three Gorgon sisters, whose terrifying appearance could turn those who looked at her to stone. Perseus beheaded her with divine assistance, and Pegasus emerged from her body. Later versions, notably Ovid's Roman account, describe her transformation by Athena. Her head became a protective emblem known as the Gorgoneion.",
    image: "/pictures/medusa.jpg",
    relatedEntries: ["perseus", "pegasus", "athena", "poseidon"],
  },
  {
    id: "cerberus",
    name: "Cerberus",
    title: "Three-Headed Guardian of the Underworld",
    category: "Creature",
    description:
      "Cerberus is the monstrous hound guarding the entrance to the Underworld, preventing the dead from escaping. Although commonly depicted with three heads, ancient accounts vary in the number. Heracles captured him as his final labour, while Orpheus overcame the dangers of the Underworld through music. Cerberus embodies the boundary between the living and the dead.",
    image: "/pictures/cerberus.avif",
    relatedEntries: ["hades", "underworld", "heracles", "orpheus"],
  },
  {
    id: "hydra",
    name: "Hydra",
    title: "The Many-Headed Serpent of Lerna",
    category: "Creature",
    description:
      "The Lernaean Hydra is a monstrous serpent whose severed heads grew back in familiar versions of the myth. Heracles confronted it during his second labour, aided by his nephew Iolaus, who prevented the heads from regenerating. Hera sent a crab to hinder him. Heracles subsequently used the Hydra's poisonous blood on his arrows.",
    image: "/pictures/hydra.jpg",
    relatedEntries: ["heracles", "hera", "cerberus", "zeus"],
  },
  {
    id: "pegasus",
    name: "Pegasus",
    title: "The Winged Horse",
    category: "Creature",
    description:
      "Pegasus is the immortal winged horse born from Medusa after Perseus beheaded her. The hero Bellerophon later tamed him with divine assistance, traditionally associated with Athena, and rode him against the Chimera. Pegasus eventually came to dwell among the gods and was associated with Zeus's thunderbolts and the spring Hippocrene.",
    image: "/pictures/pegasus.jpg",
    relatedEntries: ["medusa", "perseus", "athena", "zeus"],
  },
  {
    id: "sphinx",
    name: "Sphinx",
    title: "The Riddling Monster of Thebes",
    category: "Creature",
    description:
      "The Greek Sphinx is a mythical creature commonly depicted with a woman's head, a lion's body and wings. She terrorized Thebes by demanding answers to a riddle and killing those who failed. Oedipus solved her famous riddle by identifying the human being as the creature that walks on four, two and three legs at different stages of life.",
    image: "/pictures/sphinx.jpg",
    relatedEntries: ["oedipus", "hera", "gaia", "hydra"],
  },
  {
    id: "polyphemus",
    name: "Polyphemus",
    title: "The Cyclops Encountered by Odysseus",
    category: "Creature",
    description:
      "Polyphemus is a one-eyed giant and son of Poseidon who appears in Homer's Odyssey. He traps Odysseus and his companions in his cave. Odysseus escapes through cunning, but reveals his identity afterward, allowing Polyphemus to appeal to Poseidon for vengeance. The episode demonstrates both the advantages and dangers of the hero's cleverness and pride.",
    image: "/pictures/polyphemus.jpg",
    relatedEntries: ["odysseus", "poseidon", "athena", "troy"],
  },
  {
    id: "mount-olympus",
    name: "Mount Olympus",
    title: "Home of the Olympian Gods",
    category: "Place",
    description:
      "Mount Olympus is both a real mountain in Greece and the legendary dwelling of the Olympian gods. In Greek mythology, it is the site of divine assemblies and feasts, presided over by Zeus. Its inhabitants govern the world from their heavenly home, while other deities rule domains such as the sea and the Underworld.",
    image: "/pictures/mount-olympus.jpg",
    relatedEntries: ["zeus", "hera", "athena", "underworld"],
  },
  {
    id: "underworld",
    name: "The Underworld",
    title: "Realm of the Dead",
    category: "Place",
    description:
      "The Underworld is the realm of the dead ruled by Hades and Persephone. Greek traditions describe rivers, guardians and different regions of the afterlife, although their geography and functions vary across sources. Most mortals enter after death, while a few legendary heroes, including Heracles, Orpheus and Odysseus, visit the realm while still alive.",
    image: "/pictures/underworld.jpg",
    relatedEntries: ["hades", "persephone", "cerberus", "orpheus"],
  },
  {
    id: "troy",
    name: "Troy",
    title: "City of the Legendary Trojan War",
    category: "Place",
    description:
      "Troy, also called Ilium, is the fortified city at the center of the Trojan War in Greek mythology. The conflict follows Helen's departure with Paris and ends, in epic tradition, with the Greeks entering the city through the stratagem of the wooden horse. The archaeological site at Hisarlik in modern Turkey is widely identified with ancient Troy, although the historicity of the epic war remains uncertain.",
    image: "/pictures/troy.jpg",
    relatedEntries: ["hector", "achilles", "helen", "trojan-horse"],
  },
  {
    id: "labyrinth",
    name: "The Labyrinth",
    title: "Prison of the Minotaur",
    category: "Place",
    description:
      "The Labyrinth is the intricate structure built by the craftsman Daedalus for King Minos of Crete to contain the Minotaur. Theseus entered it to end the Athenian tribute and found his way out using Ariadne's thread. The myth is often associated with Knossos, but the existence of the legendary structure itself has not been established archaeologically.",
    image: "/pictures/labyrinth.jpg",
    relatedEntries: ["minotaur", "theseus", "poseidon", "dionysus"],
  },
  {
    id: "golden-fleece",
    name: "The Golden Fleece",
    title: "Legendary Treasure of Colchis",
    category: "Object",
    description:
      "The Golden Fleece is the golden wool of the magical ram that carried Phrixus away from danger. After reaching Colchis, Phrixus sacrificed the ram and its fleece was placed in a sacred grove guarded by a dragon. Jason and the Argonauts sought the treasure, and Medea's assistance enabled Jason to obtain it. The quest is among the best-known heroic expeditions of Greek mythology.",
    image: "/pictures/golden-fleece.jpeg",
    relatedEntries: ["jason", "medea", "hera", "zeus"],
  },
  {
    id: "trojan-horse",
    name: "Trojan Horse",
    title: "The Stratagem That Brought Down Troy",
    category: "Object",
    description:
      "The Trojan Horse is the enormous wooden horse used by the Greeks to enter Troy after years of unsuccessful siege. Associated with Odysseus's cunning, it concealed Greek warriors while the remaining army pretended to depart. The Trojans brought it into their city, enabling the Greeks to return and capture Troy. The story is recalled in the Odyssey and elaborated in later literature.",
    image: "/pictures/troyan-horse.jpg",
    relatedEntries: ["odysseus", "troy", "athena", "helen"],
  },
  {
    id: "pandoras-jar",
    name: "Pandora's Jar",
    title: "Vessel Containing the Evils of Humanity",
    category: "Object",
    description:
      "Pandora's Jar is the vessel opened by Pandora in Hesiod's Works and Days, releasing troubles into the human world while hope remained inside. The episode follows Prometheus's theft of fire and Zeus's response. Later retellings commonly call the vessel Pandora's Box, a name arising from the transmission of the story rather than the original Greek description of a jar.",
    image: "/pictures/pandora's-box.jpg",
    relatedEntries: ["prometheus", "zeus", "hephaestus", "athena"],
  },
];

export default masterData;
