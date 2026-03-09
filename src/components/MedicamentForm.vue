<script setup>
import { ref, watch } from 'vue';

const props = defineProps(['medicamentAEditer']);
const emit = defineEmits(['eventSave', 'eventAnnuler']);

const reference = ref('');
const nom = ref('');
const fournisseur = ref('');
const quantiteParUnite = ref('');
const prixUnitaire = ref(0);
const unitesEnStock = ref(0);
const imageURL = ref('');

watch(
  () => props.medicamentAEditer,
  (newMed) => {
    if (newMed) {
      reference.value = newMed.reference;
      nom.value = newMed.nom;
      fournisseur.value = newMed.fournisseur;
      quantiteParUnite.value = newMed.quantiteParUnite;
      prixUnitaire.value = newMed.prixUnitaire;
      unitesEnStock.value = newMed.unitesEnStock;
      imageURL.value = newMed.imageURL;
    }
  },
  { immediate: true }
);

function handlerSubmit() {
  emit('eventSave', {
    reference: reference.value,
    nom: nom.value,
    fournisseur: fournisseur.value,
    quantiteParUnite: quantiteParUnite.value,
    prixUnitaire: Number(prixUnitaire.value),
    unitesEnStock: Number(unitesEnStock.value),
    imageURL: imageURL.value,
  });
}
</script>

<template>
  <form class="form" @submit.prevent="handlerSubmit">
    <div class="champ">
      <label>Référence</label>
      <input v-model="reference" type="number" />
    </div>

    <div class="champ">
      <label>Nom du médicament</label>
      <input v-model="nom" type="text" />
    </div>

    <div class="champ">
      <label>Fournisseur</label>
      <input v-model="fournisseur" type="text" />
    </div>

    <div class="champ">
      <label>Forme pharmaceutique</label>
      <input v-model="quantiteParUnite" type="text" />
    </div>

    <div class="champ">
      <label>Prix unitaire</label>
      <input v-model="prixUnitaire" type="number" step="0.01" />
    </div>

    <div class="champ">
      <label>Stock</label>
      <input v-model="unitesEnStock" type="number" />
    </div>

    <div class="champ">
      <label>Image (URL)</label>
      <input v-model="imageURL" type="text" />
    </div>

    <div class="buttons">
      <button type="submit">Enregistrer</button>
      <button type="button" @click="$emit('eventAnnuler')">Annuler</button>
    </div>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  padding: 15px;
  border: 1px solid #cfe3da;
  border-radius: 10px;
  background: #f8fbfa;
}

.champ {
  display: flex;
  flex-direction: column;
  width: 200px;
}

label {
  font-size: 0.9rem;
  margin-bottom: 4px;
  font-weight: 600;
  color: #1f3b2d;
}

input {
  padding: 6px;
  border: 1px solid #b7d6c8;
  border-radius: 4px;
}

.buttons {
  display: flex;
  gap: 10px;
  align-items: flex-end;
}

button {
  padding: 6px 12px;
  border: 1px solid #88b6a4;
  border-radius: 5px;
  background: #e8f4ee;
  cursor: pointer;
}

button:hover {
  background: #d7ebe2;
}
</style>
