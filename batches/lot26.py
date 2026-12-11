import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("rome_antique_qcm", "ROME ANTIQUE", "🏛️", ["🏛️", "⚔️", "🛡️", "🏟️", "🍇"], "10 QUESTIONS SUR\nLA ROME ANTIQUE !",
    "Dix questions sur la Rome antique. Ave !", [
    ("🐺", "Quel animal a nourri Romulus et Rémus ?", ["Une ourse", "Une louve", "Une chèvre", "Une lionne"], 1, "Une louve", "Une louve !", ""),
    ("🏟️", "Où combattaient les gladiateurs à Rome ?", ["Au Panthéon", "Au Colisée", "Au Forum", "Aux thermes"], 1, "Colisée", "Ils combattaient au Colisée, à Rome !", ""),
    ("🔢", "Comment écrit-on dix en chiffres romains ?", ["V", "X", "L", "C"], 1, "X", "X !", ""),
    ("🛁", "Comment s'appelaient les bains publics romains ?", ["Les thermes", "Les arènes", "Les aqueducs", "Les villas"], 0, "Thermes", "Les thermes !", ""),
    ("🌋", "Quelle ville a été ensevelie par le Vésuve ?", ["Naples", "Pompéi", "Ostie", "Capoue"], 1, "Pompéi", "Pompéi !", ""),
    ("💧", "Quel ouvrage transportait l'eau vers les villes ?", ["Le pont-levis", "L'aqueduc", "Le moulin", "Le canal"], 1, "Aqueduc", "L'aqueduc ! Comme le pont du Gard !", ""),
    ("🔢", "Quel nombre représente la lettre M en chiffres romains ?", ["Cent", "Cinq cents", "Mille", "Dix mille"], 2, "1 000", "Mille !", ""),
    ("👑", "Qui fut le premier empereur romain ?", ["Jules César", "Auguste", "Néron", "Trajan"], 1, "Auguste", "Auguste ! Pas César !", ""),
    ("🗺️", "Comment les Romains appelaient-ils la France ?", ["La Germanie", "La Gaule", "L'Hispanie", "La Bretagne"], 1, "La Gaule", "La Gaule !", ""),
    ("🧱", "Quel mur les Romains ont-ils construit en Grande-Bretagne ?", ["Le mur d'Hadrien", "Le mur de Trajan", "Le mur de César", "Le limes du Rhin"], 0, "Hadrien", "Le mur d'Hadrien !", ""),
])

emo("meteo_emojis", "MÉTÉO EN EMOJIS", "⛅", ["⛅", "🌧️", "❄️", "🌈", "⚡"], "10 MOTS MÉTÉO\nEN EMOJIS !",
    "Dix mots de la météo en émojis. Sors ton parapluie !", "QUEL EST\nCE MOT ?", [
    ("☀️🌧️🌈", "Arc-en-ciel", "ARC-EN-CIEL", "Arc-en-ciel !"),
    ("⚡🔊", "Orage", "ORAGE", "Un orage !"),
    ("❄️⛄", "Neige", "NEIGE", "La neige !"),
    ("🌫️🚗", "Brouillard", "BROUILLARD", "Le brouillard !"),
    ("🧊🌧️", "Grêle", "GRÊLE", "La grêle !"),
    ("🌪️🏠", "Tornade", "TORNADE", "Une tornade !"),
    ("🌡️🔥🥵", "Canicule", "CANICULE", "La canicule !"),
    ("🧊🛣️🚗", "Verglas", "VERGLAS", "Le verglas !"),
    ("🌬️🍃", "Mistral", "MISTRAL", "Le mistral !"),
    ("🌅🌈❄️🌌", "Aurore boréale", "AURORE\nBORÉALE", "L'aurore boréale !"),
])

vf("cuisine_vf", "VRAI OU FAUX", "👨‍🍳", ["👨‍🍳", "🍳", "🥘", "🧂", "🔪"], "VRAI OU FAUX :\nEN CUISINE !",
   "Vrai ou faux, en cuisine. À tes fourneaux !", [
    ("🧂", "Le sel fait bouillir l'eau plus vite.", False, "Ça la fait même bouillir un poil plus tard !", ""),
    ("🥚", "Un œuf frais coule dans l'eau.", True, "Un œuf vieux flotte !", ""),
    ("🧅", "Couper un oignon fait pleurer à cause d'un gaz.", True, "Un gaz soufré !", ""),
    ("🍝", "Il faut mettre de l'huile dans l'eau des pâtes pour qu'elles ne collent pas.", False, "Il faut surtout remuer !", ""),
    ("🍯", "Le miel cristallise avec le temps.", True, "C'est normal !", ""),
    ("🍅", "Le ketchup était vendu comme médicament au dix-neuvième siècle.", True, "Aux États-Unis !", ""),
    ("🧀", "Le gruyère français a des trous.", True, "Le français, oui !", "Le gruyère suisse n'en a quasiment pas."),
    ("🌶️", "Boire de l'eau calme le piquant du piment.", False, "Le lait est bien plus efficace !", ""),
    ("🥔", "La pomme de terre vient d'Amérique du Sud.", True, "Des Andes !", ""),
    ("🍞", "La baguette doit peser environ deux cent cinquante grammes.", True, "Environ deux cent cinquante grammes !", ""),
])
