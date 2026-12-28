import test from "node:test";
import assert from "node:assert/strict";
import { verifierDemande } from "./demande.ts";

const base = { profil: "particulier", nom: "Test", commune: "Créteil", telephone: "06 12 34 56 78" };

test("une demande complète passe", () => {
  const r = verifierDemande(base);
  assert.equal(r.valide, true);
  assert.match(r.texte, /Commune : Créteil/);
});

test("il faut un moyen de répondre", () => {
  assert.ok(verifierDemande({ ...base, telephone: "" }).erreurs.telephone);
  assert.equal(verifierDemande({ ...base, telephone: "", email: "a@b.fr" }).valide, true);
});

test("téléphone, e-mail et nombre de lots mal écrits", () => {
  assert.ok(verifierDemande({ ...base, telephone: "0612" }).erreurs.telephone);
  assert.ok(verifierDemande({ ...base, email: "a@b" }).erreurs.email);
  assert.ok(verifierDemande({ ...base, profil: "copropriete", lots: "trente" }).erreurs.lots);
});

test("pas de retour à la ligne dans un champ court, pas de champ inconnu", () => {
  const r = verifierDemande({ ...base, nom: "A\r\nBcc: x@y.fr", admin: "1", commune: { a: 1 } });
  assert.equal(r.valeurs.nom, "A Bcc: x@y.fr");
  assert.equal("admin" in r.valeurs, false);
  assert.ok(r.erreurs.commune);
});
