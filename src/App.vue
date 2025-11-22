<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterView } from 'vue-router'
import { PrinterRepository, PrinterService } from './interfaces-and-classes/printer/printer-repository';
import type { Printer } from './interfaces-and-classes/printer/printers';
import type { Figure } from './interfaces-and-classes/figure/figures';
import { FigureRepository, FigureService } from './interfaces-and-classes/figure/figure-repository';
import type { PlasticCoil } from './interfaces-and-classes/coil/coils';
import { CoilRepository, CoilService } from './interfaces-and-classes/coil/coil-repository';
import HeaderComponent from './components/HeaderComponent.vue';
import FooterComponent from './components/FooterComponent.vue';

const allPrinters = ref<Printer[]>([]);
const allFigures = ref<Figure[]>([]);
const allCoils = ref<PlasticCoil[]>([]);

const printerRepository = new PrinterRepository()
const printer = new PrinterService(printerRepository)
const loadAllPrintersInfo = async () => {
  await printer.getAllPrintersInfo();
  allPrinters.value = printer.expGetAllPrintersInfo();
}

const figureRepository = new FigureRepository()
const figure = new FigureService(figureRepository)
const loadAllFiguresInfo = async () => {
  await figure.getAllFiguresInfo();
  allFigures.value = figure.exportFigureInfo();
}

const coilRepository = new CoilRepository()
const coil = new CoilService(coilRepository)
const loadAllCoilsInfo = async () => {
  await coil.getAllCoilsInfo();
  allCoils.value = coil.exportCoilsInfo();
}

onMounted(loadAllPrintersInfo)
onMounted(loadAllFiguresInfo)
onMounted(loadAllCoilsInfo)

</script>

<template>
  <HeaderComponent />
  <RouterView :all-printers="allPrinters" :all-figures="allFigures" :all-coils="allCoils" />
  <FooterComponent />
</template>

<style>
@font-face {
  font-display: swap;
  font-family: 'Cygre';
  font-style: normal;
  font-weight: 400;
  src: url('fonts/Cygre-Regular.woff2') format('woff2');
}

@font-face {
  font-display: swap;
  font-family: 'Cygre';
  font-style: normal;
  font-weight: 600;
  src: url('fonts/Cygre-SemiBold.woff2') format('woff2');
}

* {
  box-sizing: border-box;
}

:root {
  --background-color: #FBFBFB;
  --block-color: #FFFFFF;
  --main-text-color: #020202;
  --else-text-color-50: #ACACAC;
  --else-text-color-33: #CCCCCC;
  --error-accent-color: #FF220C;
  --block-accent-color-06: #02020206;
  --block-accent-color-10: #02020210;
  --block-accent-color-20: #00663310;
  --error-accent-color-20: #FF220C20;
  --main-accent-color: #006633;
  --shadow-big: 0 0 15px #02020207;
  --shadow-small: 0 0 12px #02020205;
  --shadow-popup: 0 0 9px #02020211;
  --font-size-1: 1.6rem;
  --font-size-2: 2.4rem;
  --font-size-3: 3.2rem;

  font-size: 62.5%;
  height: 100%
}

body {
  font-family: 'Cygre', sans-serif;
  font-weight: 400;
  background-color: var(--background-color);
  font-size: var(--font-size-1);
  letter-spacing: 0.39px;
  color: var(--main-text-color);
  line-height: 1;
  margin: 0;
  overflow-x: hidden;
  min-height: 100%;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header {
  background-color: var(--block-color);
  box-shadow: var(--shadow-big);
  border-radius: 0 0 2rem 2rem;
  padding: 2.1rem 5rem;
  position: sticky;
  top: 0;
  z-index: 999;
}

header nav {
  display: flex;
  gap: 20px;
  margin: 0 auto;
  max-width: max-content;
}

main {
  flex: 1 0 auto;
}

footer {
  flex: 0 0 auto;
  background-color: var(--block-color);
  border-radius: 2rem 2rem 0 0;
  padding: 2.1rem 5rem;
  color: var(--else-text-color-33);
  box-shadow: var(--shadow-big);
}

.wrapper {
  max-width: calc(100% - 30rem);
  width: 100%;
  margin: 0 auto;
}

h2 {
  font-size: var(--font-size-2);
  font-weight: 400;
  color: var(--else-text-color-50);
  margin: 25px 0 0;
}

h2:first-child {
  margin: 0;
}

p {
  margin: 0;
  word-wrap: break-word;
}

a {
  text-decoration: none;
  font-size: var(--font-size-1);
  font-weight: 400;
  transition: 0.2s;
  line-height: 1;
  color: var(--else-text-color-50);
}

button {
  font-family: 'Cygre', sans-serif;
  font-weight: 400;
  font-size: var(--font-size-1);
  color: var(--main-text-color);
  transition: 0.2s;
  cursor: pointer;
  border: none;
  width: 100%;
  background-color: #02020225;
  transition: 0.2s;
  border-radius: 10px;
  padding: 10px 25px;
}

button.delete {
  background-color: var(--error-accent-color-20);
  color: var(--error-accent-color);
}

button:hover {
  opacity: 80%;
}

input,
select,
option {
  font-family: 'Cygre', sans-serif;
  font-weight: 400;
  font-size: var(--font-size-1);
  color: var(--main-text-color);
  transition: 0.2s;
  line-height: 1;
  outline: none;
  border-radius: 0.9rem;
  min-height: 4rem;
  padding: 0 1.1rem;
  margin: 0;
  border: 2px solid var(--else-text-color-50);
}

textarea {
  font-family: 'Cygre', sans-serif;
  font-weight: 400;
  font-size: var(--font-size-1);
  color: var(--main-text-color);
  transition: 0.2s;
  line-height: 1;
}

small {
  color: red;
  display: none;
  margin-top: 2.5px;
}

.main-div {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.main-title {
  font-size: 28px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 5px;
}

.main-title span {
  color: #02020275;
}

.all-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 60%;
  max-width: 60%;
  flex-wrap: wrap;
}

.big-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.item {
  background-color: white;
  padding: 20px;
  border-radius: 20px;
  box-shadow: var(--shadow-small);
}

.metric {
  display: flex;
  flex-direction: column;
  font-size: 16px;
  color: #02020275;
}

.metric span {
  color: #020202;
  font-size: 24px;
}

.metric span.busy {
  color: var(--main-accent-color)
}

.metrics {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}

.actions {
  display: flex;
  width: 100%;
  gap: 10px;
  margin-top: 15px;
}

.info {
  color: var(--else-text-color-33);
  border: 1px solid var(--else-text-color-33);
  width: 100%;
  min-height: 4rem;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 15px;
}

dialog {
  border: none;
  border-radius: 1rem;
}

.add-form-div {
  min-width: 40%;
  max-width: 40%;
}

.add-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.add-form input,
select {
  width: 100%;
  margin-top: 5px;
}

.add-form button {
  border-radius: 10px;
  padding: 10px 15px;
  margin-top: 15px;
}

.edit-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  font-weight: 600;
  font-size: var(--font-size-2);
}

.edit-title svg {
  width: 24px;
  height: 24px;
  cursor: pointer;
  transition: 0.2s;
}

.edit-title svg:hover {
  opacity: 50%;
}

.blue {
  color: blue !important;
}

.red {
  color: red !important;
}

.black {
  color: black !important;
}

.green {
  color: green !important;
}

.blueviolet {
  color: blueviolet !important;
}

@media (max-width: 920px) {
  .wrapper {
    max-width: calc(100% - 10rem);
  }

  .main-div {
    flex-direction: column;
    align-items: center;
  }

  h1 {
    text-align: center;
  }

  .actions {
    flex-direction: column;
  }

  .add-form-div {
    max-width: 100%;
    min-width: 100%;
  }

  .all-items {
    max-width: 100%;
    min-width: 100%;
  }

}

@media (max-width: 420px) {
  .wrapper {
    max-width: calc(100% - 5rem);
  }

  header nav {
    flex-wrap: wrap;
    justify-content: space-between;
  }
}

@media (min-width: 1270px) {
  .wrapper {
    width: 90%;
    max-width: 1270px;
  }
}
</style>
