<script setup lang="ts">
import FiguresPage from '@/components/FiguresPage.vue';
import type { Printer } from '@/interfaces-and-classes/printer/printers';

interface Props {
  allPrinters: Printer[]
}

defineProps<Props>();
</script>

<template>
  <main class="wrapper">
    <FiguresPage :all-printers="allPrinters"/>
  </main>
</template>