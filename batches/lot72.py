import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("cartes_jeux_qcm", "JEUX DE CARTES", "🃏", ["🃏", "♠️", "♥️", "♦️", "♣️"], "10 QUESTIONS\nSUR LES CARTES !",
    "Dix questions sur les jeux de cartes. À toi de jouer !", [
    ("♥️", "Combien y a-t-il de couleurs dans un jeu de cartes classique ?", ["4", "2", "3", "6"], 0, "4", "Quatre : cœur, carreau, trèfle et pique !", ""),
    ("👑", "Quelle carte est la plus forte entre le roi et l'as, dans beaucoup de jeux ?", ["L'as", "Le roi", "La dame", "Le valet"], 0, "L'as", "L'as !", ""),
    ("🤴", "Quelle carte se trouve juste en dessous de la dame ?", ["Le valet", "Le roi", "Le dix", "L'as"], 0, "Valet", "Le valet !", ""),
    ("🃏", "Quelle carte farceuse peut remplacer n'importe quelle autre ?", ["Le joker", "Le valet", "L'as", "Le deux"], 0, "Joker", "Le joker !", ""),
    ("♣️", "Quelle couleur de carte ressemble à une feuille de trèfle ?", ["Le trèfle", "Le pique", "Le cœur", "Le carreau"], 0, "Trèfle", "Le trèfle, bien sûr !", ""),
    ("🔴", "De quelle couleur sont les cœurs et les carreaux ?", ["Rouges", "Noirs", "Bleus", "Verts"], 0, "Rouges", "Rouges !", ""),
    ("🧘", "Comment s'appelle le jeu de cartes qu'on fait tout seul ?", ["La réussite", "La bataille", "Le tarot", "La belote"], 0, "Réussite", "La réussite, ou le solitaire !", ""),
    ("🔀", "Comment dit-on quand on mélange les cartes avant de jouer ?", ["On bat les cartes", "On tape les cartes", "On lave les cartes", "On plie les cartes"], 0, "Battre", "On bat les cartes !", ""),
    ("🏠", "Que construit-on en empilant des cartes en équilibre ?", ["Un château de cartes", "Une tour de garde", "Un pont-levis", "Un igloo"], 0, "Château de cartes", "Un château de cartes !", ""),
    ("🇨🇳", "Dans quel pays seraient nées les toutes premières cartes à jouer ?", ["En Chine", "En France", "En Égypte", "Au Brésil"], 0, "Chine", "En Chine !", ""),
])

vf("maisons_monde_vf", "VRAI OU FAUX", "🏠", ["🏠", "⛺", "🛖", "🏔️", "🌍"], "VRAI OU FAUX :\nMAISONS DU MONDE !",
   "Vrai ou faux, spécial maisons du monde. Toc toc, on entre ?", [
    ("⛺", "Le tipi était la tente de certains peuples amérindiens.", True, "Une tente en forme de cône !", ""),
    ("🛖", "La yourte est une maison ronde que l'on peut démonter.", True, "Les nomades de Mongolie l'emportent avec eux !", ""),
    ("🌊", "Les maisons sur pilotis sont surélevées pour éviter l'eau.", True, "Elles restent au sec en cas de crue !", ""),
    ("🧊", "Il fait plus chaud dans un igloo que dehors.", True, "La neige isole très bien du froid !", ""),
    ("🏔️", "Le chalet est une maison en bois typique de la montagne.", True, "On en voit beaucoup dans les Alpes !", ""),
    ("🪨", "Une maison troglodyte est creusée dans la roche.", True, "On en trouve dans la vallée de la Loire !", ""),
    ("🐴", "La roulotte est une maison sur roues.", True, "Autrefois tirée par des chevaux !", ""),
    ("🌳", "Il est impossible de construire une maison dans un arbre.", False, "Les cabanes dans les arbres existent partout !", ""),
    ("🚢", "Certaines personnes vivent toute l'année sur une péniche.", True, "Ce sont des bateaux-maisons !", ""),
    ("🏯", "Au Japon, les maisons traditionnelles ont des murs en papier.", True, "Des cloisons coulissantes en papier de riz !", ""),
])

emo("jardin_emojis", "AU JARDIN", "🌻", ["🌻", "🌱", "🪴", "🐝", "🌷"], "10 OBJETS\nDU JARDIN !",
    "Dix objets du jardin cachés dans les émojis. On jardine !", "QUEL\nOBJET ?", [
    ("💧🪣🌸", "Arrosoir", "L'ARROSOIR", "C'est l'arrosoir !"),
    ("🌳🛌🌳", "Hamac", "LE\nHAMAC", "C'est le hamac !"),
    ("✂️🌹", "Sécateur", "LE\nSÉCATEUR", "C'est le sécateur !"),
    ("🌱🟩⚙️", "Tondeuse", "LA\nTONDEUSE", "C'est la tondeuse !"),
    ("🐍💦", "Tuyau d'arrosage", "LE TUYAU\nD'ARROSAGE", "C'est le tuyau d'arrosage !"),
    ("🪴🟤", "Pot de fleurs", "LE POT\nDE FLEURS", "C'est le pot de fleurs !"),
    ("🌱🏠☀️", "Serre", "LA\nSERRE", "C'est la serre !"),
    ("👨‍🌾🐦❌", "Épouvantail", "L'ÉPOUVAN-\nTAIL", "C'est l'épouvantail !"),
    ("⛏️🌱", "Pelle", "LA\nPELLE", "C'est la pelle !"),
    ("🐦🏠🌳", "Nichoir", "LE\nNICHOIR", "C'est le nichoir !"),
])

qcm("expressions_chiffres_qcm", "EXPRESSIONS", "🔢", ["🔢", "💬", "🇫🇷", "🧠", "😄"], "10 EXPRESSIONS\nAVEC DES CHIFFRES !",
    "Dix expressions françaises avec des chiffres. Complète-les !", [
    ("👔", "Quand on s'habille très élégamment, on se met sur son...", ["Trente et un", "Vingt-deux", "Dix-huit", "Cent un"], 0, "Trente et un", "Sur son trente et un !", ""),
    ("😍", "Quand on est fou de joie, on est au... ciel.", ["Septième", "Troisième", "Dixième", "Premier"], 0, "Septième", "Au septième ciel !", ""),
    ("😈", "Un enfant très turbulent fait les... coups.", ["Quatre cents", "Mille", "Cent", "Dix"], 0, "Quatre cents", "Les quatre cents coups !", ""),
    ("🤲", "Quelqu'un de très maladroit a deux mains...", ["Gauches", "Droites", "Molles", "Vides"], 0, "Gauches", "Deux mains gauches !", ""),
    ("🚶", "Quand on attend en marchant nerveusement, on fait les... pas.", ["Cent", "Dix", "Mille", "Deux"], 0, "Cent", "Les cent pas !", ""),
    ("🍴", "Quand on mange énormément, on mange comme...", ["Quatre", "Deux", "Dix", "Cent"], 0, "Quatre", "Comme quatre !", ""),
    ("🤔", "Quand on hésite beaucoup, on ne va pas par... chemins.", ["Quatre", "Trois", "Deux", "Cent"], 0, "Quatre", "Par quatre chemins !", ""),
    ("✂️", "Quelqu'un de très pointilleux coupe les cheveux en...", ["Quatre", "Deux", "Dix", "Mille"], 0, "Quatre", "Couper les cheveux en quatre !", ""),
    ("🐈", "Quand il n'y a presque personne, il n'y a pas... chats.", ["Trois", "Dix", "Cent", "Deux"], 0, "Trois", "Pas trois chats !", ""),
    ("⚡", "Quand on va très vite, on fait quelque chose en... temps, trois mouvements.", ["Deux", "Quatre", "Dix", "Cinq"], 0, "Deux", "En deux temps, trois mouvements !", ""),
])
