import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("mexique_qcm", "MEXIQUE", "🇲🇽", ["🇲🇽", "🌮", "🌵", "🌶️", "🎺"], "10 QUESTIONS\nSUR LE MEXIQUE !",
    "Dix questions sur le Mexique. Vamos, c'est parti !", [
    ("🗣️", "Quelle est la langue la plus parlée au Mexique ?", ["L'espagnol", "Le portugais", "L'anglais", "Le français"], 0, "Espagnol", "C'est l'espagnol !", ""),
    ("🦅", "Quel oiseau figure au centre du drapeau mexicain, avec un serpent dans le bec ?", ["Un aigle", "Un perroquet", "Un hibou", "Un colibri"], 0, "Un aigle", "C'est un aigle !", ""),
    ("🎺", "Comment s'appellent les musiciens mexicains en grand chapeau et costume brodé ?", ["Les mariachis", "Les gondoliers", "Les troubadours", "Les cow-boys"], 0, "Mariachis", "Ce sont les mariachis !", ""),
    ("🪅", "Quel objet rempli de bonbons les enfants cassent-ils avec un bâton pendant les fêtes ?", ["La piñata", "Le piñon", "La pinça", "La paella"], 0, "Piñata", "C'est la piñata !", ""),
    ("🛕", "Quelle cité maya possède une célèbre pyramide à escaliers ?", ["Chichén Itzá", "Machu Picchu", "Angkor", "Pétra"], 0, "Chichén Itzá", "C'est Chichén Itzá !", ""),
    ("🤼", "Comment s'appelle la lutte mexicaine où les combattants portent des masques ?", ["La lucha libre", "Le sumo", "Le judo", "La boxe thaï"], 0, "Lucha libre", "C'est la lucha libre !", ""),
    ("🌶️", "Quel petit piment vert porte le nom d'une ville mexicaine ?", ["Le jalapeño", "Le poivron", "Le paprika", "Le wasabi"], 0, "Jalapeño", "C'est le jalapeño !", ""),
    ("🎨", "Quelle peintre mexicaine est célèbre pour ses autoportraits et ses sourcils ?", ["Frida Kahlo", "Mona Lisa", "Coco Chanel", "Marie Curie"], 0, "Frida Kahlo", "C'est Frida Kahlo !", ""),
    ("🏖️", "Quelle station balnéaire mexicaine borde la mer des Caraïbes ?", ["Cancún", "Nice", "Miami", "Ibiza"], 0, "Cancún", "C'est Cancún !", ""),
    ("🇺🇸", "Quel grand pays se trouve juste au nord du Mexique ?", ["Les États-Unis", "Le Brésil", "Le Canada", "Cuba"], 0, "États-Unis", "Ce sont les États-Unis !", ""),
])

vf("araignees_vf", "VRAI OU FAUX", "🕷️", ["🕷️", "🕸️", "🌙", "🦗", "🍂"], "VRAI OU FAUX :\nLES ARAIGNÉES !",
   "Vrai ou faux, spécial araignées. N'aie pas peur !", [
    ("🕸️", "Le fil d'araignée est plus solide que l'acier, à épaisseur égale.", True, "C'est un des matériaux les plus résistants de la nature !", ""),
    ("👀", "La plupart des araignées ont huit yeux.", True, "Même si beaucoup voient assez mal !", ""),
    ("🕷️", "Toutes les araignées tissent une toile.", False, "Certaines chassent en sautant ou en courant sur leurs proies !", ""),
    ("🦟", "Les araignées nous aident en mangeant des moustiques et des mouches.", True, "Ce sont de super chasseuses d'insectes !", ""),
    ("🦷", "Les araignées mâchent leur nourriture avec des dents.", False, "Elles n'ont pas de dents, elles aspirent leur repas !", ""),
    ("🌍", "On trouve des araignées sur tous les continents sauf l'Antarctique.", True, "Il fait trop froid pour elles là-bas !", ""),
    ("🕷️", "La mygale est une araignée géante et poilue.", True, "Certaines sont aussi grandes qu'une assiette !", ""),
    ("🎈", "Certaines petites araignées voyagent dans les airs grâce à leur fil.", True, "Le vent les emporte comme des montgolfières !", ""),
    ("🛌", "On avale plusieurs araignées par an en dormant.", False, "C'est une légende, elles évitent notre bouche !", ""),
    ("🔄", "Les araignées muent pour grandir.", True, "Elles quittent leur vieille peau devenue trop petite !", ""),
])

emo("comptines_emojis", "COMPTINES", "🎶", ["🎶", "🌙", "🐭", "🐌", "⛵"], "10 COMPTINES\nEN EMOJIS !",
    "Dix comptines cachées dans les émojis. Chante avec moi !", "QUELLE\nCOMPTINE ?", [
    ("👨‍👦🔔😴", "Frère Jacques", "FRÈRE\nJACQUES", "C'est Frère Jacques !"),
    ("🌙✍️🪶", "Au clair de la lune", "AU CLAIR\nDE LA LUNE", "C'est Au clair de la lune !"),
    ("🐭💚🌿", "Une souris verte", "UNE SOURIS\nVERTE", "C'est Une souris verte !"),
    ("🌧️👧🐑", "Il pleut, bergère", "IL PLEUT,\nBERGÈRE", "C'est Il pleut, bergère !"),
    ("🐌📏🏠", "Petit escargot", "PETIT\nESCARGOT", "C'est Petit escargot !"),
    ("⛵👶🌊", "Il était un petit navire", "UN PETIT\nNAVIRE", "C'est Il était un petit navire !"),
    ("🌲🚶🐺", "Promenons-nous dans les bois", "PROMENONS-\nNOUS", "C'est Promenons-nous dans les bois !"),
    ("🌾💨😴", "Meunier, tu dors", "MEUNIER,\nTU DORS", "C'est Meunier, tu dors !"),
    ("🐦🪶✂️", "Alouette", "ALOUETTE", "C'est Alouette, gentille alouette !"),
    ("🐊😢🌊", "Ah ! Les crocodiles", "LES\nCROCODILES", "C'est Ah ! Les crocodiles !"),
])

qcm("portugal_qcm", "PORTUGAL", "🇵🇹", ["🇵🇹", "🐓", "🌊", "🚋", "🏰"], "10 QUESTIONS\nSUR LE PORTUGAL !",
    "Dix questions sur le Portugal. Bora, c'est parti !", [
    ("🥮", "Quel petit flan en pâte feuilletée est la pâtisserie star du Portugal ?", ["Le pastel de nata", "Le macaron", "Le cannoli", "Le churros"], 0, "Pastel de nata", "C'est le pastel de nata !", ""),
    ("🐓", "Quel animal coloré est un symbole porte-bonheur du Portugal ?", ["Le coq de Barcelos", "Le taureau", "Le lion", "Le dauphin"], 0, "Coq de Barcelos", "C'est le coq de Barcelos !", ""),
    ("🎤", "Comment s'appelle la chanson traditionnelle portugaise, souvent mélancolique ?", ["Le fado", "Le flamenco", "Le reggae", "Le rap"], 0, "Fado", "C'est le fado !", ""),
    ("🐟", "Quel poisson salé et séché est le plat préféré des Portugais ?", ["La morue", "Le saumon", "Le thon", "La sardine fraîche"], 0, "La morue", "C'est la morue, le bacalhau !", ""),
    ("⚽", "Quel célèbre footballeur portugais porte souvent le numéro sept ?", ["Cristiano Ronaldo", "Lionel Messi", "Neymar", "Kylian Mbappé"], 0, "Ronaldo", "C'est Cristiano Ronaldo !", ""),
    ("🧱", "Comment s'appellent les carreaux de faïence bleus et blancs qui décorent les façades ?", ["Les azulejos", "Les mosaïques", "Les vitraux", "Les tomettes"], 0, "Azulejos", "Ce sont les azulejos !", ""),
    ("🍷", "Quelle ville du nord du Portugal a donné son nom à un vin célèbre ?", ["Porto", "Faro", "Braga", "Coimbra"], 0, "Porto", "C'est Porto !", ""),
    ("🏖️", "Comment s'appelle la région ensoleillée du sud du Portugal, célèbre pour ses plages ?", ["L'Algarve", "La Provence", "La Toscane", "L'Andalousie"], 0, "L'Algarve", "C'est l'Algarve !", ""),
    ("🏝️", "Quelle île portugaise de l'Atlantique est la ville natale de Ronaldo ?", ["Madère", "La Corse", "La Sicile", "La Crète"], 0, "Madère", "C'est Madère !", ""),
    ("🗺️", "Avec quel seul pays le Portugal a-t-il une frontière terrestre ?", ["L'Espagne", "La France", "L'Italie", "Le Maroc"], 0, "L'Espagne", "C'est l'Espagne !", ""),
])
