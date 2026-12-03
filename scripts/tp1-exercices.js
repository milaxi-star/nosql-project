
// Exercice 1 : Afficher le prénom et l'email des étudiants de Sousse
db.etudiants.find(
    { ville: "Sousse" },
    { _id: 0, prenom: 1, email: 1 }
);


// Exercice 2 : Compter les formations de la catégorie DevOps
db.formations.countDocuments(
    { categorie: "DevOps" }
);


// Exercice 3 : Afficher les formations débutantes dont le prix est <= 250
db.formations.find(
    { niveau: "Débutant", prix: { $lte: 250 } },
    { _id: 0, titre: 1, prix: 1 }
).sort({ prix: 1 });


// Exercice 4 : Afficher les 2 étudiants les plus âgés
db.etudiants.find(
    {},
    { _id: 0, prenom: 1, age: 1 }
).sort({ age: -1 }).limit(2);


// Exercice 5 : Afficher les étudiants inscrits qui ont la compétence Python
db.etudiants.find(
    { inscrit: true, competences: "Python" },
    { _id: 0, prenom: 1 }
);


// Exercice 6 : Ajouter le tag Populaire à la formation F01
db.formations.updateOne(
    { _id: "F01" },
    { $addToSet: { tags: "Populaire" } }
);


// Exercice 7 : Augmenter de 50 le prix des formations DevOps
db.formations.updateMany(
    { categorie: "DevOps" },
    { $inc: { prix: 50 } }
);

// Vérifier les nouveaux prix
db.formations.find(
    { categorie: "DevOps" },
    { _id: 0, titre: 1, prix: 1 }
);


// Exercice 8 : Supprimer le champ stage des étudiants qui le possèdent
db.etudiants.updateMany(
    { stage: { $exists: true } },
    { $unset: { stage: "" } }
);
