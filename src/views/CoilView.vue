<script setup lang="ts">
import CoilsPage from '@/components/CoilsPage.vue';
import type { Printer } from '@/interfaces-and-classes/printer/printers';

interface Props {
  allPrinters: Printer[]
}

defineProps<Props>();
</script>

<template>
  <main class="wrapper">
    <CoilsPage :all-printers="allPrinters"/>
  </main>
</template>