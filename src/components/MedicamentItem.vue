<script setup>
defineProps(['med']);

const emit = defineEmits([
  'eventSupprimer',
  'eventModifier',
  'eventPlus',
  'eventMoins',
]);
</script>

<template>
  <div class="row">
    <div class="nom">{{ med.nom }}</div>
    <div class="forme">{{ med.quantiteParUnite }}</div>
    <div class="stock">{{ med.unitesEnStock }}</div>

    <div class="img">
      <img class="pic" :src="med.imageURL" alt="image médicament" />
    </div>

    <div class="actions">
      <button class="btn" @click="emit('eventSupprimer')">Supprimer</button>
      <button class="btn" @click="emit('eventModifier')">Modifier</button>
      <button class="btn petit" @click="emit('eventPlus')">+1</button>
      <button class="btn petit" @click="emit('eventMoins')">-1</button>
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #cfe3da;
  border-radius: 6px;
  padding: 10px;
  background: #f8fbfa;
  flex-wrap: wrap;
}

.nom {
  flex: 1 1 180px;
  font-weight: bold;
  color: #1f3b2d;
}

.forme {
  flex: 1 1 180px;
  color: #4f6358;
}

.stock {
  flex: 0 1 80px;
  text-align: center;
  color: #175c3a;
  font-weight: 600;
}

.img {
  flex: 0 1 100px;
  display: flex;
  justify-content: center;
}

.pic {
  width: 60px;
  height: 40px;
  object-fit: contain;
}

.actions {
  flex: 1 1 220px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.btn {
  padding: 5px 10px;
  border: 1px solid #b7d6c8;
  border-radius: 4px;
  background: #e8f4ee;
  color: #1f3b2d;
  cursor: pointer;
}

.btn:hover {
  background: #d7ebe2;
}

.btn.petit {
  min-width: 42px;
}

/* responsive */
@media (max-width: 900px) {
  .row {
    flex-direction: column;
    align-items: flex-start;
  }

  .nom,
  .forme,
  .stock,
  .img,
  .actions {
    width: 100%;
    flex: none;
  }

  .stock {
    text-align: left;
  }

  .img {
    justify-content: flex-start;
  }

  .actions {
    justify-content: flex-start;
  }
}
</style>