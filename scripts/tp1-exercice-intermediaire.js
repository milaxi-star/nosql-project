
use("eduplatform");

// Question 1 : Afficher le prénom et la ville des étudiants inscrits, sans _id
db.etudiants.find(
    { inscrit: true },
    { _id: 0, prenom: 1, ville: 1 }
);

// Question 2 : Compter les étudiants de niveau Ingénieur 1
db.etudiants.countDocuments(
    { niveau: "Ingénieur 1" }
);

// Question 3 : Afficher le titre et le prix des formations entre 200 et 300 DT
db.formations.find(
    { prix: { $gte: 200, $lte: 300 } },
    { _id: 0, titre: 1, prix: 1 }
);

// Question 4 : Afficher le prénom et l'âge des étudiants de moins de 22 ans
db.etudiants.find(
    { age: { $lt: 22 } },
    { _id: 0, prenom: 1, age: 1 }
);

// Question 5 : Afficher le prénom des étudiants habitant Monastir ou Nabeul
db.etudiants.find(
    { ville: { $in: ["Monastir", "Nabeul"] } },
    { _id: 0, prenom: 1 }
);

// Question 6 : Afficher le titre des formations de catégorie Bases de données ou de niveau Avancé
db.formations.find(
    {
        $or: [
            { categorie: "Bases de données" },
            { niveau: "Avancé" }
        ]
    },
    { _id: 0, titre: 1 }
);

// Question 7 : Afficher le prénom des étudiants inscrits qui ne sont pas en Ingénieur 3
db.etudiants.find(
    {
        inscrit: true,
        niveau: { $ne: "Ingénieur 3" }
    },
    { _id: 0, prenom: 1 }
);
