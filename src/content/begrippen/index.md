---
title: "Begrippenlijst (A-Z)"
description: "Interactief A-Z overzicht van alle technische begrippen uit het Graduaat Programmeren (HoGent), filterbaar per semester, opleidingsonderdeel en trefwoord."
aside: false
search: false
---

<script setup>
import { data as items } from './begrippen.data'
</script>

# Begrippenlijst (A-Z)

Doorzoek en filter alle technische begrippen uit het Graduaat Programmeren (AJ1 & AJ2). Kies een semester, klik op een opleidingsonderdeel of filter direct op beginletter en trefwoord.

<CatalogTable :items="items" categoryLabel="begrippen" />
