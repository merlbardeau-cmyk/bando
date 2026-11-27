/* Contenu tout public de BANDO. Le contenu de la bande est chiffré dans bande.enc.txt. */
const THEMES=[
{t:"Pays qui ont une frontière terrestre avec la France",a:[["Espagne",1],["Italie",1],["Allemagne",1],["Belgique",1],["Suisse",1],["Luxembourg",2],["Andorre",2],["Monaco",2],["Brésil (Guyane)",3]]},
{t:"Synonymes de « bourré »",a:[["Pété",1],["Torché",1],["Rond",1],["Arraché",1],["Cuité",2],["Fracassé",2],["Pinté",2],["Éméché",3],["Gris",3]]},
{t:"Clubs de foot portugais",a:[["Benfica",1],["FC Porto",1],["Sporting",1],["Braga",2],["Vitória Guimarães",2],["Boavista",2],["Rio Ave",3],["Marítimo",3],["Belenenses",3]]},
{t:"Footballeurs portugais",a:[["Cristiano Ronaldo",1],["Luís Figo",1],["Pepe",1],["Bruno Fernandes",1],["Bernardo Silva",2],["Rafael Leão",2],["Ricardo Quaresma",2],["Rui Costa",2],["Eusébio",3]]},
{t:"Villes du Portugal",a:[["Lisbonne",1],["Porto",1],["Faro",2],["Coimbra",2],["Braga",2],["Sintra",2],["Aveiro",3],["Évora",3],["Guimarães",3]]},
{t:"Plats et spécialités portugaises",a:[["Francesinha",1],["Pastel de nata",1],["Bacalhau",1],["Bifana",2],["Caldo verde",2],["Sardinhas assadas",2],["Arroz de pato",3],["Cataplana",3],["Polvo à lagareiro",3]]},
{t:"Types de vin de Porto",a:[["Ruby",1],["Tawny",1],["Blanc",2],["Rosé",2],["Vintage",2],["LBV",3],["Colheita",3],["Crusted",3],["Reserva",3]]},
{t:"Marques de bière",a:[["Heineken",1],["Kronenbourg",1],["Leffe",1],["Corona",1],["Desperados",1],["Super Bock",2],["Sagres",2],["Chimay",3],["Duvel",3]]},
{t:"Cocktails",a:[["Mojito",1],["Spritz",1],["Margarita",1],["Piña colada",1],["Caipirinha",2],["Cosmopolitan",2],["Negroni",2],["Old Fashioned",3],["Long Island",3]]},
{t:"Écoles de commerce françaises",a:[["HEC",1],["ESSEC",1],["ESCP",1],["EM Lyon",1],["EDHEC",2],["Euridis",2],["Skema",2],["NEOMA",3],["IDRAC",3]]},
{t:"Anglicismes de consultant",a:[["ASAP",1],["Call",1],["Deadline",1],["Feedback",1],["Brainstorming",2],["KPI",2],["Benchmark",2],["Onboarding",2],["Scalable",3]]},
{t:"Start-up et licornes françaises",a:[["Doctolib",1],["BlaBlaCar",1],["Mistral AI",1],["Back Market",2],["Qonto",2],["Alan",2],["Ledger",2],["Contentsquare",3],["Mirakl",3]]},
{t:"Grandes fortunes mondiales récentes",a:[["Elon Musk",1],["Jeff Bezos",1],["Bernard Arnault",1],["Mark Zuckerberg",1],["Bill Gates",1],["Warren Buffett",2],["Larry Ellison",2],["Larry Page",3],["Sergey Brin",3]]},
{t:"Monnaies",a:[["Euro",1],["Dollar",1],["Livre sterling",1],["Franc suisse",1],["Yen",1],["Yuan",2],["Rouble",2],["Dirham",2],["Real brésilien",3]]},
{t:"Présidents de la Ve République (intérims compris)",a:[["De Gaulle",1],["Chirac",1],["Sarkozy",1],["Hollande",1],["Macron",1],["Mitterrand",1],["Pompidou",2],["Giscard d'Estaing",2],["Alain Poher",3]]},
{t:"Capitales africaines",a:[["Alger",1],["Tunis",1],["Le Caire",1],["Dakar",1],["Rabat",2],["Bamako",2],["Kinshasa",2],["Nairobi",2],["Addis-Abeba",3]]},
{t:"Films avec Jean Dujardin",a:[["OSS 117",1],["Brice de Nice",1],["The Artist",1],["Les Petits Mouchoirs",2],["Le Loup de Wall Street",2],["99 francs",2],["Un gars, une fille",2],["Lucky Luke",3],["Le Daim",3]]},
{t:"Actrices françaises",a:[["Marion Cotillard",1],["Sophie Marceau",1],["Audrey Tautou",1],["Catherine Deneuve",1],["Brigitte Bardot",1],["Léa Seydoux",2],["Isabelle Adjani",2],["Eva Green",2],["Adèle Exarchopoulos",3]]},
{t:"Rappeurs marseillais",a:[["Jul",1],["SCH",1],["IAM",1],["Soprano",1],["Naps",2],["Alonzo",2],["L'Algérino",2],["Keny Arkana",3],["Kofs",3]]},
{t:"Chanteurs de reggaeton",a:[["Daddy Yankee",1],["J Balvin",1],["Bad Bunny",1],["Maluma",1],["Ozuna",2],["Karol G",2],["Nicky Jam",2],["Don Omar",2],["Rauw Alejandro",3]]},
{t:"Jeux vidéo en ligne",a:[["League of Legends",1],["Fortnite",1],["Call of Duty",1],["FIFA / EA FC",1],["Counter-Strike",2],["Valorant",2],["Rocket League",2],["World of Warcraft",2],["Dota 2",3]]},
{t:"Dessins animés des années 2000",a:[["Pokémon",1],["Bob l'éponge",1],["Code Lyoko",1],["Totally Spies",1],["Oggy et les cafards",1],["Kim Possible",2],["Les Razmoket",2],["Yu-Gi-Oh!",2],["Teen Titans",3]]},
{t:"Ce qu'on trouve dans une boîte techno à 5h",a:[["Un DJ",1],["Des lasers",1],["Un fumoir",1],["Un vestiaire",2],["Des lunettes de soleil",2],["Un mec torse nu",2],["De l'eau à 6 euros",2],["Un mec qui danse seul",3],["Un éventail",3]]}
];
const VM=[
["J.K. Rowling a vécu à Porto avant de publier Harry Potter.",true,"Vrai. Elle y a enseigné l'anglais au début des années 90."],
["La librairie Lello a officiellement inspiré Poudlard.",false,"Mytho. Rowling a dit qu'elle n'y avait jamais mis les pieds."],
["Le pont Dom Luís I a été conçu par un associé de Gustave Eiffel.",true,"Vrai. Théophile Seyrig, ancien associé d'Eiffel."],
["Cristiano Ronaldo est né à Porto.",false,"Mytho. Il est né à Funchal, sur l'île de Madère."],
["Le FC Porto a gagné la Ligue des champions avec José Mourinho.",true,"Vrai. En 2004."],
["Porto a été la capitale du Portugal.",false,"Mytho. Jamais. Lisbonne, et un temps Rio de Janeiro."],
["La ville de Porto doit son nom au Portugal.",false,"Mytho. C'est l'inverse : le Portugal vient de Portus Cale, l'ancien nom de la région de Porto."],
["Le vin de Porto est obtenu en ajoutant de l'eau-de-vie pendant la fermentation.",true,"Vrai. C'est le mutage : ça garde le sucre et monte l'alcool."],
["La plupart des grandes caves de Porto sont en réalité à Vila Nova de Gaia.",true,"Vrai. De l'autre côté du Douro."],
["Les habitants de Porto sont surnommés les « tripeiros », les mangeurs de tripes.",true,"Vrai."],
["Lisbonne est plus au nord que Porto.",false,"Mytho. Porto est au nord, Lisbonne plus au sud."],
["Le Portugal est le premier producteur mondial de liège.",true,"Vrai."],
["Le Portugal et l'Angleterre ont la plus vieille alliance diplomatique encore en vigueur.",true,"Vrai. Elle date de 1386."],
["Le Benfica est un club de Porto.",false,"Mytho. C'est un club de Lisbonne."],
["Le pastel de nata a été inventé par des moines.",true,"Vrai. Au monastère des Hiéronymites, à Lisbonne."],
["Le Douro prend sa source en Espagne.",true,"Vrai. Il s'appelle Duero côté espagnol."],
["Au Portugal, un homme dit « obrigado » et une femme dit « obrigada ».",true,"Vrai. Ça s'accorde avec celui qui remercie."],
["La Francesinha est à l'origine un plat végétarien.",false,"Mytho. Viande, saucisse, fromage fondu, sauce à la bière. Rien de végétarien."]
];
const WORDS=[["Bière","Cidre"],["Porto","Lisbonne"],["Francesinha","Croque-monsieur"],["DJ","Chanteur"],["Mariage","Fiançailles"],["Boîte de nuit","Bar"],["Uber","Taxi"],["Vin","Champagne"],["Gueule de bois","Fatigue"],["Plage","Piscine"],["Tinder","Instagram"],["Football","Rugby"],["Ronaldo","Messi"],["Avion","Train"],["Pizza","Burger"],["Banque","Assurance"],["Patron","Manager"],["Stage","Alternance"],["Crossfit","Musculation"],["Ski","Snowboard"],["Montre","Bracelet"],["Tequila","Vodka"],["Pastel de nata","Croissant"],["Fado","Opéra"],["Coloc","Airbnb"],["Netflix","YouTube"],["Café","Thé"],["Barbe","Moustache"],["Zurich","Genève"],["Lyon","Marseille"]];
const ACC=[
"{A} est accusé d'avoir disparu d'une soirée sans prévenir personne.",
"{A} est accusé d'avoir menti sur l'heure à laquelle il est rentré.",
"{A} est accusé d'avoir le pire goût musical de la table.",
"{A} est accusé de ne jamais rembourser les tournées.",
"{A} est accusé de s'endormir le premier à chaque soirée.",
"{A} est accusé d'avoir déjà pleuré devant un film.",
"{A} est accusé d'être le plus gros mytho de la table.",
"{A} est accusé de draguer le serveur ou la serveuse à chaque resto.",
"{A} est accusé de mettre 40 minutes à se préparer.",
"{A} est accusé d'avoir déjà vomi dans un endroit inapproprié.",
"{A} est accusé de répondre « j'arrive » alors qu'il n'est même pas habillé.",
"{A} est accusé de connaître par cœur les paroles de chansons gênantes."
];
const BINGO=[
"Quelqu'un renverse son verre","Quelqu'un dit « dernier verre » et en reprend un","Le serveur se trompe dans la commande","Quelqu'un perd son téléphone 5 minutes","Quelqu'un parle de son ex","Quelqu'un chante faux à voix haute","Quelqu'un s'endort assis","Quelqu'un paie une tournée de shots","On se fait refouler d'un endroit","Quelqu'un tente une phrase en portugais","Quelqu'un mange une Francesinha","Quelqu'un trébuche (sans se faire mal)","Un inconnu s'incruste à la table","Quelqu'un passe un appel vidéo","Quelqu'un parle boulot","Quelqu'un dit « on rentre » avant 2h","Quelqu'un danse seul","Photo de groupe ratée","Quelqu'un a oublié sa carte bancaire","Quelqu'un commande un plat qu'il ne finit pas","Quelqu'un dit « je suis pas bourré »","Quelqu'un se trompe de chemin"
];
