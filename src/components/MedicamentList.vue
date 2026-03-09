<script setup>
import { onMounted, reactive, ref, computed } from 'vue';
import { Medicament } from '../Medicament.js';
import MedicamentItem from './MedicamentItem.vue';
import MedicamentForm from './MedicamentForm.vue';

const url = 'https://springajax.herokuapp.com/api/medicaments';

const listeMed = reactive([]);
const showForm = ref(false);
const medEnCoursEdition = ref(null);
const texteRecherche = ref('');

// charger liste des médicaments
function getMed() {
  fetch(url, { method: 'GET' })
    .then((response) => response.json())
    .then((dataJSON) => {
      listeMed.splice(0, listeMed.length);

      for (const m of dataJSON._embedded.medicaments) {
        listeMed.push(new Medicament(m));
      }
    })
    .catch((error) => {
      console.log(error);
    });
}

// afficher ou cacher formulaire
function handlerToggleForm() {
  showForm.value = !showForm.value;

  // si on ouvre formulaire en mode ajout, on vide le médicament en cours d'édition
  if (showForm.value) {
    medEnCoursEdition.value = null;
  }
}

// ajout ou modification
function handlerSaveMed(data) {
  // si on modifie un médicament existant
  if (medEnCoursEdition.value !== null) {
    fetch(url + '/' + medEnCoursEdition.value.reference, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
      .then(() => {
        showForm.value = false;
        medEnCoursEdition.value = null;
        getMed();
      })
      .catch((error) => {
        console.log(error);
      });
  } else {
    // sinon on ajoute un nouveau médicament
    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
      .then(() => {
        showForm.value = false;
        getMed();
      })
      .catch((error) => {
        console.log(error);
      });
  }
}

// supprimer totalement un médicament
function handlerSupprimer(med) {
  fetch(url + '/' + med.reference, {
    method: 'DELETE',
  })
    .then(() => {
      getMed();
    })
    .catch((error) => {
      console.log(error);
    });
}

// ajouter 1 au stock
function handlerPlusStock(med) {
  const medicamentModifie = {
    reference: med.reference,
    nom: med.nom,
    fournisseur: med.fournisseur,
    quantiteParUnite: med.quantiteParUnite,
    prixUnitaire: med.prixUnitaire,
    unitesEnStock: med.unitesEnStock + 1,
    unitesCommandees: med.unitesCommandees,
    niveauDeReappro: med.niveauDeReappro,
    indisponible: med.indisponible,
    imageURL: med.imageURL,
  };

  fetch(url + '/' + med.reference, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(medicamentModifie),
  })
    .then(() => {
      getMed();
    })
    .catch((error) => {
      console.log(error);
    });
}

// enlever 1 au stock
function handlerMoinsStock(med) {
  if (med.unitesEnStock <= 0) return;

  const medicamentModifie = {
    reference: med.reference,
    nom: med.nom,
    fournisseur: med.fournisseur,
    quantiteParUnite: med.quantiteParUnite,
    prixUnitaire: med.prixUnitaire,
    unitesEnStock: med.unitesEnStock - 1,
    unitesCommandees: med.unitesCommandees,
    niveauDeReappro: med.niveauDeReappro,
    indisponible: med.indisponible,
    imageURL: med.imageURL,
  };

  fetch(url + '/' + med.reference, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(medicamentModifie),
  })
    .then(() => {
      getMed();
    })
    .catch((error) => {
      console.log(error);
    });
}

// préparer la modification d'un médicament
function handlerModifier(med) {
  medEnCoursEdition.value = med;
  showForm.value = true;
}

// annuler le formulaire
function handlerAnnulerForm() {
  showForm.value = false;
  medEnCoursEdition.value = null;
}

// liste filtrée pour la recherche
const listeMedFiltree = computed(() => {
  return listeMed.filter(
    (med) =>
      med.nom.toLowerCase().includes(texteRecherche.value.toLowerCase()) ||
      med.quantiteParUnite
        .toLowerCase()
        .includes(texteRecherche.value.toLowerCase()) ||
      med.fournisseur.toLowerCase().includes(texteRecherche.value.toLowerCase())
  );
});

onMounted(() => {
  getMed();
});
</script>

<template>
  <div class="list">
    <div class="toolbar">
      <button class="add" @click="handlerToggleForm">
        Ajouter un médicament
      </button>

      <input
        v-model="texteRecherche"
        type="text"
        placeholder="Rechercher un médicament..."
        class="search"
      />
    </div>

    <MedicamentForm
      v-if="showForm"
      :medicamentAEditer="medEnCoursEdition"
      @eventSave="handlerSaveMed"
      @eventAnnuler="handlerAnnulerForm"
    />

    <div class="entete">
      <div class="col">Nom</div>
      <div class="col">Forme</div>
      <div class="col">Stock</div>
      <div class="col">Image</div>
      <div class="col actions">Actions</div>
    </div>

    <MedicamentItem
      v-for="med in listeMedFiltree"
      :key="med.reference"
      :med="med"
      @eventSupprimer="() => handlerSupprimer(med)"
      @eventPlus="() => handlerPlusStock(med)"
      @eventMoins="() => handlerMoinsStock(med)"
      @eventModifier="() => handlerModifier(med)"
    />
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.add {
  border: 1px solid #b7d6c8;
  border-radius: 4px;
  background: #e8f4ee;
  padding: 8px 12px;
  cursor: pointer;
  color: #1f3b2d;
}

.add:hover {
  background: #d7ebe2;
}

.search {
  flex: 1;
  max-width: 320px;
  min-width: 220px;
  padding: 8px;
  border: 1px solid #b7d6c8;
  border-radius: 4px;
  box-sizing: border-box;
}

.entete {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: bold;
  padding: 10px;
  background: #e8f4ee;
  border-radius: 6px;
  color: #1f3b2d;
}

.col {
  width: 20%;
}

.col.actions {
  width: 30%;
  text-align: right;
}

/* responsive */
@media (max-width: 900px) {
  .toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .search {
    max-width: 100%;
    width: 100%;
  }

  .entete {
    display: none;
  }
}

@media (max-width: 600px) {
  .add {
    width: 100%;
  }
}
</style>