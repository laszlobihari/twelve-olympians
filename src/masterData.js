const masterData = [
  {
    id: "zeus",
    name: "Zeus",
    title: "King of the Gods | God of the Sky and Thunder",
    category: "God",
    description:
      "Zeus is the supreme ruler of Mount Olympus and the most powerful of the Greek gods. Armed with his thunderbolt, he governs the sky and maintains order among gods and mortals. Known for his numerous love affairs, Zeus fathered many of Greek mythology's greatest heroes, including Heracles and Perseus.",
    image: "/god_pictures/zeus.jpg",
    relatedEntries: ["hera", "poseidon", "athena", "demeter"],
  },
  {
    id: "hera",
    name: "Hera",
    title: "Queen of the Gods | Goddess of Marriage and Family",
    category: "Goddess",
    description:
      "Hera is the queen of Mount Olympus and the wife of Zeus. As the goddess of marriage, she protects married women and the sacred bonds of family. Despite her divine authority, Hera is notorious for her jealousy and relentless persecution of Zeus's lovers and their children, particularly the hero Heracles.",
    image: "/god_pictures/hera.jpg",
    relatedEntries: ["zeus", "ares", "hephaestus", "dionysus"],
  },
  {
    id: "poseidon",
    name: "Poseidon",
    title: "God of the Sea, Earthquakes and Horses",
    category: "God",
    description:
      "Poseidon is the powerful ruler of the seas and brother of Zeus and Hades. Wielding his mighty trident, he can summon devastating storms and earthquakes. Known for his unpredictable temper, Poseidon famously tormented the hero Odysseus for years after he blinded the Cyclops Polyphemus, Poseidon's son.",
    image: "/god_pictures/poseidon.jpg",
    relatedEntries: ["zeus", "athena", "demeter", "apollo"],
  },
  {
    id: "demeter",
    name: "Demeter",
    title: "Goddess of Agriculture and the Harvest",
    category: "Goddess",
    description:
      "Demeter is the goddess of agriculture, fertility and the harvest, responsible for the growth of crops and the nourishment of humanity. When her daughter Persephone was abducted by Hades, Demeter's grief caused the earth to become barren. Their eventual reunion and separation became a mythological explanation for the changing seasons.",
    image: "/god_pictures/demeter.jpg",
    relatedEntries: ["zeus", "poseidon", "hermes", "dionysus"],
  },
  {
    id: "athena",
    name: "Athena",
    title: "Goddess of Wisdom and Strategic Warfare",
    category: "Goddess",
    description:
      "Athena is the goddess of wisdom, strategic warfare and craftsmanship. Unlike the bloodthirsty Ares, she represents discipline, intelligence and calculated victory in battle. According to mythology, Athena was born fully grown and armed from Zeus's head. She became the patron goddess of Athens after defeating Poseidon in a divine contest.",
    image: "/god_pictures/athena.jpg",
    relatedEntries: ["zeus", "poseidon", "ares", "hephaestus"],
  },
  {
    id: "apollo",
    name: "Apollo",
    title: "God of Music, Prophecy and Healing",
    category: "God",
    description:
      "Apollo is the god of music, prophecy, healing and archery, celebrated for his beauty and artistic talents. The famous Oracle of Delphi delivered prophecies in his name. Twin brother of Artemis, Apollo was also a formidable archer who could bring both disease and healing, demonstrating the dual nature of his divine powers.",
    image: "/god_pictures/apollo.jpg",
    relatedEntries: ["artemis", "zeus", "hermes", "poseidon"],
  },
  {
    id: "artemis",
    name: "Artemis",
    title: "Goddess of the Hunt and Wilderness",
    category: "Goddess",
    description:
      "Artemis is the goddess of hunting, wild animals and the wilderness, often depicted carrying a bow and accompanied by deer or hunting dogs. Twin sister of Apollo, she fiercely protects her independence and has sworn eternal virginity. Her unforgiving nature is illustrated by the tragic fate of Actaeon, whom she transformed into a stag.",
    image: "/god_pictures/artemis.jpg",
    relatedEntries: ["apollo", "zeus", "hera", "aphrodite"],
  },
  {
    id: "ares",
    name: "Ares",
    title: "God of War, Violence and Bloodshed",
    category: "God",
    description:
      "Ares is the god of war, representing the brutality, chaos and bloodlust of battle. Unlike Athena, who favors strategy, Ares delights in direct confrontation and violence. Despite his fearsome reputation, he frequently suffers humiliating defeats in mythology. He is also famous for his passionate affair with Aphrodite, the goddess of love.",
    image: "/god_pictures/ares.jpg",
    relatedEntries: ["athena", "aphrodite", "hephaestus", "hera"],
  },
  {
    id: "aphrodite",
    name: "Aphrodite",
    title: "Goddess of Love, Beauty and Desire",
    category: "Goddess",
    description:
      "Aphrodite is the goddess of love, beauty and desire, possessing the power to inspire irresistible passion among gods and mortals alike. According to one famous tradition, she emerged from the sea foam. Her promise to grant Paris the love of Helen helped set in motion the events that led to the Trojan War.",
    image: "/god_pictures/aphrodite.jpg",
    relatedEntries: ["ares", "hephaestus", "hera", "athena"],
  },
  {
    id: "hephaestus",
    name: "Hephaestus",
    title: "God of Fire, Metalworking and Craftsmanship",
    category: "God",
    description:
      "Hephaestus is the divine blacksmith of Mount Olympus, renowned for his extraordinary craftsmanship and mastery of fire and metal. Despite being physically disabled and rejected by his mother Hera in some traditions, he created magnificent weapons and armor for gods and heroes, including the famous shield of Achilles.",
    image: "/god_pictures/hephaestus.jpg",
    relatedEntries: ["hera", "aphrodite", "ares", "athena"],
  },
  {
    id: "hermes",
    name: "Hermes",
    title: "Messenger of the Gods | God of Trade and Travelers",
    category: "God",
    description:
      "Hermes is the swift-footed messenger of the gods and protector of travelers, merchants and thieves. Recognizable by his winged sandals and herald's staff, he moves freely between Olympus, Earth and the Underworld. Famous for his cunning, Hermes stole Apollo's cattle while still an infant and later reconciled with him through the gift of a lyre.",
    image: "/god_pictures/hermes.jpg",
    relatedEntries: ["zeus", "apollo", "dionysus", "demeter"],
  },
  {
    id: "dionysus",
    name: "Dionysus",
    title: "God of Wine, Festivity and Theatre",
    category: "God",
    description:
      "Dionysus is the god of wine, festivity, theatre and ecstatic celebration. Born to Zeus and the mortal Semele, he is famous for his unusual second birth from Zeus's thigh. His followers participated in wild religious rituals, and his myths reveal both the liberating joy and dangerous madness associated with his divine influence.",
    image: "/god_pictures/dionysus.jpg",
    relatedEntries: ["zeus", "hera", "hermes", "hephaestus"],
  },
];

export default masterData;
