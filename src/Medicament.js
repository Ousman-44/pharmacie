export class Medicament {
  constructor(medicamentJSON) {
    this._reference = medicamentJSON.reference;
    this._nom = medicamentJSON.nom;
    this._fournisseur = medicamentJSON.fournisseur;
    this._quantiteParUnite = medicamentJSON.quantiteParUnite;
    this._prixUnitaire = medicamentJSON.prixUnitaire;
    this._unitesEnStock = medicamentJSON.unitesEnStock;
    this._unitesCommandees = medicamentJSON.unitesCommandees;
    this._niveauDeReappro = medicamentJSON.niveauDeReappro;
    this._indisponible = medicamentJSON.indisponible;
    this._imageURL = medicamentJSON.imageURL;
  }
  get reference() {
    return this._reference;
  }
  get nom() {
    return this._nom;
  }
  get fournisseur() {
    return this._fournisseur;
  }
  get quantiteParUnite() {
    return this._quantiteParUnite;
  }
  get prixUnitaire() {
    return this._prixUnitaire;
  }
  get unitesEnStock() {
    return this._unitesEnStock;
  }
  get unitesCommandees() {
    return this._unitesCommandees;
  }
  get niveauDeReappro() {
    return this._niveauDeReappro;
  }
  get indisponible() {
    return this._indisponible;
  }
  get imageURL() {
    return this._imageURL;
  }
  set unitesEnStock(unitesEnStock) {
    this._unitesEnStock = unitesEnStock;
  }
  toString() {
    return `${this._nom} (${this._quantiteParUnite})`;
  }
}
