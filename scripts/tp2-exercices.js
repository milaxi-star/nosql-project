use("eduplatform");

// Étape 0 : vérifier les données
db.etudiants.countDocuments();
db.formations.countDocuments();


// Étape 1 : ajouter des adresses
db.etudiants.updateOne(
  { prenom: "Amine" },
  { $set: { adresse: { rue: "12 rue de la Liberté", ville: "Monastir", codePostal: "5000" } } }
);

db.etudiants.updateOne(
  { prenom: "Sarra" },
  { $set: { adresse: { rue: "8 rue Ibn Khaldoun", ville: "Sousse", codePostal: "4000" } } }
);

db.etudiants.updateOne(
  { prenom: "Ines" },
  { $set: { adresse: { rue: "5 avenue Habib Bourguiba", ville: "Monastir", codePostal: "5000" } } }
);

// Chercher les étudiants de Monastir
db.etudiants.find(
  { "adresse.ville": "Monastir" },
  { _id: 0, prenom: 1, adresse: 1 }
);

// Modifier le code postal d'Amine
db.etudiants.updateOne(
  { prenom: "Amine" },
  { $set: { "adresse.codePostal": "5001" } }
);

db.etudiants.findOne({ prenom: "Amine" }, { _id: 0, adresse: 1 });


// Étape 2 : ajouter les sessions
db.formations.updateOne(
  { _id: "F01" },
  {
    $set: {
      sessions: [
        { code: "F01-S1", debut: new Date("2027-01-11"), places: 20, inscrits: 18 },
        { code: "F01-S2", debut: new Date("2027-02-08"), places: 20, inscrits: 7 }
      ]
    }
  }
);

db.formations.updateOne(
  { _id: "F02" },
  {
    $set: {
      sessions: [
        { code: "F02-S1", debut: new Date("2027-01-18"), places: 15, inscrits: 15 }
      ]
    }
  }
);

// Chercher une session précise
db.formations.find({ "sessions.code": "F01-S2" }, { titre: 1 });

// Chercher les formations avec au moins 15 inscrits
db.formations.find({ "sessions.inscrits": { $gte: 15 } }, { titre: 1 });

// Ajouter un inscrit à F01-S2
db.formations.updateOne(
  { _id: "F01", "sessions.code": "F01-S2" },
  { $inc: { "sessions.$.inscrits": 1 } }
);

db.formations.findOne({ _id: "F01" }, { _id: 0, sessions: 1 });


// Étape 3 : ajouter des avis
db.formations.updateOne(
  { _id: "F01" },
  {
    $set: {
      avis: [
        { auteur: "Sarra", note: 5, commentaire: "Très clair" },
        { auteur: "Omar", note: 3, commentaire: "Un peu rapide" }
      ]
    }
  }
);

db.formations.updateOne(
  { _id: "F03" },
  {
    $set: {
      avis: [
        { auteur: "Omar", note: 5, commentaire: "Projet concret" },
        { auteur: "Lina", note: 4, commentaire: "Bon rythme" }
      ]
    }
  }
);

// Sans $elemMatch, les conditions peuvent concerner deux avis différents
db.formations.find(
  { "avis.auteur": "Omar", "avis.note": { $gte: 4 } },
  { titre: 1 }
);

// Avec $elemMatch, les conditions concernent le même avis
db.formations.find(
  { avis: { $elemMatch: { auteur: "Omar", note: { $gte: 4 } } } },
  { titre: 1 }
);

// Modifier la note d'Omar
db.formations.updateOne(
  { _id: "F01", "avis.auteur": "Omar" },
  { $set: { "avis.$.note": 4 } }
);

db.formations.find(
  { avis: { $elemMatch: { auteur: "Omar", note: { $gte: 4 } } } },
  { titre: 1 }
);


// Étape 4 : interroger les tableaux
db.etudiants.find(
  { competences: { $all: ["Java", "Docker"] } },
  { _id: 0, prenom: 1 }
);

db.etudiants.find(
  { competences: { $in: ["Docker", "Python"] } },
  { _id: 0, prenom: 1 }
);

db.etudiants.find(
  { competences: { $size: 2 } },
  { _id: 0, prenom: 1, competences: 1 }
);


// Étape 5 : modifier les tableaux
db.etudiants.updateOne(
  { prenom: "Amine" },
  { $addToSet: { competences: "Java" } }
);

db.etudiants.updateOne(
  { prenom: "Amine" },
  { $addToSet: { competences: "MongoDB" } }
);

db.etudiants.updateOne(
  { prenom: "Ines" },
  { $pull: { competences: "CSS" } }
);

db.etudiants.find(
  { prenom: { $in: ["Amine", "Ines"] } },
  { _id: 0, prenom: 1, competences: 1 }
);


// Étape 6 : créer les références
const amine = db.etudiants.findOne({ prenom: "Amine" })._id;
const sarra = db.etudiants.findOne({ prenom: "Sarra" })._id;
const omar = db.etudiants.findOne({ prenom: "Omar" })._id;
const lina = db.etudiants.findOne({ prenom: "Lina" })._id;



// Créer les inscriptions
db.inscriptions.insertMany([
  { etudiantId: amine, formationId: "F01", date: new Date("2026-12-01"), note: 15 },
  { etudiantId: amine, formationId: "F03", date: new Date("2026-12-02"), note: 12 },
  { etudiantId: sarra, formationId: "F01", date: new Date("2026-12-01"), note: 17 },
  { etudiantId: sarra, formationId: "F02", date: new Date("2026-12-03"), note: 14 },
  { etudiantId: omar, formationId: "F03", date: new Date("2026-12-02"), note: 16 },
  { etudiantId: omar, formationId: "F04", date: new Date("2026-12-04"), note: 13 },
  { etudiantId: lina, formationId: "F05", date: new Date("2026-12-03"), note: 11 }
]);

db.inscriptions.countDocuments();

// Afficher les formations d'Amine
db.inscriptions.find(
  { etudiantId: amine },
  { _id: 0, formationId: 1, note: 1 }
);

db.formations.find(
  { _id: { $in: ["F01", "F03"] } },
  { titre: 1 }
);

db.inscriptions.countDocuments({ formationId: "F01" });


// Étape 7 : ajouter une référence enrichie
db.inscriptions.updateMany(
  { formationId: "F01" },
  { $set: { titreFormation: "MongoDB pour débutants" } }
);

db.inscriptions.find(
  { etudiantId: amine },
  { _id: 0, formationId: 1, titreFormation: 1 }
);


// Étape 9 : exercices

// Exercice 1 : adresse d'Omar
db.etudiants.updateOne(
  { prenom: "Omar" },
  { $set: { adresse: { rue: "Rue de votre choix", ville: "Tunis", codePostal: "1000" } } }
);

db.etudiants.find(
  { "adresse.ville": "Tunis" },
  { _id: 0, prenom: 1 }
);

// Exercice 2 : sessions avec 20 places
db.formations.find(
  { "sessions.places": 20 },
  { titre: 1 }
);

// Exercice 3 : ajouter une session à F03
db.formations.updateOne(
  { _id: "F03" },
  {
    $push: {
      sessions: {
        code: "F03-S1",
        debut: new Date("2027-03-01"),
        places: 25,
        inscrits: 0
      }
    }
  }
);

// Exercice 4 : avis de Lina avec une note >= 4
db.formations.find(
  { avis: { $elemMatch: { auteur: "Lina", note: { $gte: 4 } } } },
  { titre: 1 }
);

// Exercice 5 : retirer Docker
db.etudiants.updateMany(
  { competences: "Docker" },
  { $pull: { competences: "Docker" } }
);

db.etudiants.find({ competences: "Docker" });

// Exercice 6 : formations de Sarra
db.inscriptions.find(
  { etudiantId: sarra },
  { _id: 0, formationId: 1, note: 1 }
);

db.formations.find(
  { _id: { $in: ["F01", "F02"] } },
  { titre: 1 }
);

// Exercice 7 : ajouter le titre de F03
db.inscriptions.updateMany(
  { formationId: "F03" },
  { $set: { titreFormation: "Spring Boot" } }
);

db.inscriptions.find(
  { etudiantId: amine },
  { _id: 0, formationId: 1, titreFormation: 1 }
);


// Vérifications finales
db.etudiants.countDocuments({ "adresse.ville": "Monastir" });

db.formations.findOne({ _id: "F01" }).sessions.length;

db.formations.countDocuments({
  avis: { $elemMatch: { auteur: "Omar", note: { $gte: 4 } } }
});

db.inscriptions.countDocuments();

db.inscriptions.countDocuments({ titreFormation: { $exists: true } });