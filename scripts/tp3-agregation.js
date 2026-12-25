
use("eduplatform");

// Exercice 1 : étudiants par niveau
db.etudiants.aggregate([
  { $group: { _id: "$niveau", nb: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);


// Exercice 2 : prix moyen par catégorie
db.formations.aggregate([
  {
    $group: {
      _id: "$categorie",
      prixMoyen: { $avg: "$prix" }
    }
  },
  { $sort: { prixMoyen: -1 } }
]);


// Exercice 3 : formations avec une moyenne >= 14
db.inscriptions.aggregate([
  {
    $group: {
      _id: "$formationId",
      noteMoyenne: { $avg: "$note" }
    }
  },
  { $match: { noteMoyenne: { $gte: 14 } } },
  {
    $lookup: {
      from: "formations",
      localField: "_id",
      foreignField: "_id",
      as: "formation"
    }
  },
  { $unwind: "$formation" },
  {
    $project: {
      _id: 0,
      formation: "$formation.titre",
      noteMoyenne: 1
    }
  }
]);


// Exercice 4 : étudiants avec plus de 2 compétences
db.etudiants.aggregate([
  {
    $match: {
      $expr: {
        $gt: [{ $size: "$competences" }, 2]
      }
    }
  },
  { $project: { _id: 0, prenom: 1 } }
]);


// Exercice 5 : nombre d'inscriptions par étudiant
db.etudiants.aggregate([
  {
    $lookup: {
      from: "inscriptions",
      localField: "_id",
      foreignField: "etudiantId",
      as: "inscriptions"
    }
  },
  {
    $project: {
      _id: 0,
      prenom: 1,
      nbInscriptions: { $size: "$inscriptions" }
    }
  }
]);


// Exercice 6 : durée totale et moyenne par formation
db.consultations.aggregate([
  {
    $group: {
      _id: "$formationId",
      dureeTotale: { $sum: "$duree" },
      dureeMoyenne: { $avg: "$duree" }
    }
  },
  { $sort: { dureeTotale: -1 } },
  { $limit: 3 }
]);


// Exercice 7 : index sur formationId
const avant = db.consultations
  .find({ formationId: "F03" })
  .explain("executionStats").executionStats;

({
  trouves: avant.nReturned,
  docsExamines: avant.totalDocsExamined
});

db.consultations.createIndex({ formationId: 1 });

const apres = db.consultations
  .find({ formationId: "F03" })
  .explain("executionStats").executionStats;

({
  trouves: apres.nReturned,
  docsExamines: apres.totalDocsExamined
});
