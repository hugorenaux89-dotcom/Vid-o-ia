import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("langues_monde_qcm", "LANGUES DU MONDE", "🗣️", ["🗣️", "🌍", "💬", "📖", "🔤"], "10 QUESTIONS SUR\nLES LANGUES !",
    "Dix questions sur les langues du monde. Tu parles combien de langues ?", [
    ("🇧🇷", "Quelle langue parle-t-on au Brésil ?", ["Espagnol", "Portugais", "Brésilien", "Italien"], 1, "Portugais", "Le portugais !", ""),
    ("👋", "Comment dit-on bonjour en espagnol ?", ["Hello", "Hola", "Ciao", "Hallo"], 1, "Hola", "Hola !", ""),
    ("🙏", "Comment dit-on merci en italien ?", ["Gracias", "Danke", "Grazie", "Obrigado"], 2, "Grazie", "Grazie !", ""),
    ("🇨🇦", "Quelles sont les deux langues officielles du Canada ?", ["Anglais et français", "Anglais et espagnol", "Français et inuit", "Anglais seulement"], 0, "Anglais, français", "L'anglais et le français !", ""),
    ("🇨🇭", "Combien la Suisse a-t-elle de langues nationales ?", ["2", "3", "4", "5"], 2, "4", "Quatre ! Allemand, français, italien et romanche !", ""),
    ("🌍", "Quelle langue a le plus de locuteurs natifs ?", ["Anglais", "Espagnol", "Mandarin", "Hindi"], 2, "Mandarin", "Le chinois mandarin !", ""),
    ("🇪🇬", "Quelle langue parle-t-on en Égypte ?", ["L'arabe", "Le grec", "Le turc", "Le persan"], 0, "Arabe", "L'arabe !", ""),
    ("🙏", "Comment dit-on merci en allemand ?", ["Danke", "Bitte", "Tak", "Dank je"], 0, "Danke", "Danke !", ""),
    ("🇧🇪", "Quelles langues sont officielles en Belgique ?", ["Français seulement", "Français, néerlandais, allemand", "Français et anglais", "Néerlandais seulement"], 1, "FR, NL, DE", "Français, néerlandais et allemand !", ""),
    ("🇯🇵", "Comment dit-on merci en japonais ?", ["Arigato", "Konnichiwa", "Sayonara", "Kawaii"], 0, "Arigato", "Arigato !", ""),
])

vf("robots_tech_vf", "VRAI OU FAUX", "🤖", ["🤖", "💻", "📱", "🛰️", "🔋"], "VRAI OU FAUX :\nLA TECHNOLOGIE !",
   "Vrai ou faux, spécial technologie. Allume ton cerveau !", [
    ("📱", "Le premier iPhone est sorti en deux mille sept.", True, "En deux mille sept !", ""),
    ("💻", "Le mot bug vient d'un vrai insecte coincé dans un ordinateur.", True, "Un papillon de nuit, en quarante-sept !", "Harvard Mark II, 1947."),
    ("🌐", "Internet et le Web, c'est exactement la même chose.", False, "Le Web n'est qu'un service d'Internet !", ""),
    ("🛰️", "Le GPS fonctionne grâce à des satellites.", True, "Une trentaine de satellites !", ""),
    ("🔋", "Il faut toujours vider complètement sa batterie de téléphone avant de la recharger.", False, "Pas pour les batteries lithium !", ""),
    ("🤖", "Le mot robot vient du tchèque.", True, "De robota, le travail !", ""),
    ("📧", "Le premier e-mail a été envoyé dans les années soixante-dix.", True, "En mille neuf cent soixante et onze !", ""),
    ("🖱️", "La souris d'ordinateur a été inventée dans les années soixante.", True, "Par Douglas Engelbart !", ""),
    ("📶", "Le Wi-Fi veut dire Wireless Fidelity officiellement.", False, "C'est juste un nom de marque !", ""),
    ("💾", "Un octet contient huit bits.", True, "Huit bits !", ""),
])

txt("devinettes_5", "DEVINETTES", "🤔", ["🤔", "❓", "💡", "🧠", "🔎"], "10 DEVINETTES\nPOUR LES MALINS !",
    "Dix devinettes pour les malins. Réfléchis bien !", "QUI\nSUIS-JE ?", [
    ('Le jour, je suis\nplein de pieds.\nLa nuit, je suis vide.', 'Le jour, je suis plein de pieds. La nuit, je suis vide. Qui suis-je ?', '👟', 'Une chaussure', 'UNE\nCHAUSSURE', 'Une chaussure !', None),
    ('Je commence par E,\nje finis par E,\net je contiens une lettre.', "Je commence par E, je finis par E, et je ne contiens qu'une lettre.", '✉️', 'Une enveloppe', 'UNE\nENVELOPPE', 'Une enveloppe !', None),
    ('Je grandis\nquand je mange,\nje meurs si je bois.', 'Je grandis quand je mange, et je meurs si je bois.', '🔥', 'Le feu', 'LE FEU', 'Le feu !', None),
    ("J'ai un œil\nmais je ne vois rien,\net je tourne très vite.", "J'ai un œil mais je ne vois rien, et je tourne très vite.", '🌀', 'Un cyclone', 'UN CYCLONE', 'Un cyclone !', None),
    ('Je monte\nmais je ne\nredescends jamais.', 'Je monte, mais je ne redescends jamais.', '🎂', "L'âge", "L'ÂGE", 'Ton âge !', None),
    ('Je fais le tour\ndu monde en restant\ndans mon coin.', 'Je fais le tour du monde en restant dans mon coin.', '📮', 'Un timbre', 'UN TIMBRE', 'Un timbre !', None),
    ('Plus je suis chaud,\nplus je suis frais.', 'Plus je suis chaud, plus je suis frais.', '🥖', 'Le pain', 'LE PAIN', 'Le pain !', None),
    ('Plus je vieillis,\nplus je\nrapetisse.', 'Plus je vieillis, plus je rapetisse.', '🕯️', 'Une bougie', 'UNE BOUGIE', 'Une bougie !', None),
    ("On me gonfle d'air\npuis on me donne\ndes coups de pied.", "On me gonfle d'air, puis on me donne des coups de pied.", '⚽', 'Un ballon', 'UN BALLON', 'Un ballon !', None),
    ('Quatre pattes le matin,\ndeux à midi,\ntrois le soir.', "Le dernier, l'énigme du Sphinx ! Quatre pattes le matin, deux à midi, trois le soir.", '🧓', "L'humain", "L'HUMAIN", "L'humain ! Bébé, adulte, puis avec une canne !", None),
], size=56)
