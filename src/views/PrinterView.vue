<script setup lang="ts">
import type { Printer } from '@/interfaces-and-classes/printer/printers';
import PrintersPage from '../components/PrintersPage.vue';

interface Props {
  allPrinters: Printer[]
}

defineProps<Props>();
</script>

<template>
  <main class="wrapper">
    <PrintersPage :all-printers="allPrinters"/>
  </main>
</template>