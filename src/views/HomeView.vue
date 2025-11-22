<script setup lang="ts">
import type { Printer, } from '@/interfaces-and-classes/printer/printers';
import TheWelcome from '../components/TheWelcome.vue'
import type { Figure } from '@/interfaces-and-classes/figure/figures';
import type { PlasticCoil } from '@/interfaces-and-classes/coil/coils';

interface Props {
  allPrinters: Printer[],
  allFigures: Figure[],
  allCoils: PlasticCoil[]
}

defineProps<Props>();
</script>

<template>
  <main class="wrapper">
    <TheWelcome :all-printers="allPrinters" :all-figures="allFigures" :all-coils="allCoils"/>
  </main>
</template>
