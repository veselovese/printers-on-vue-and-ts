<script setup lang="ts">
import { PrinterRepository, PrinterService } from '@/interfaces-and-classes/printer/printer-repository';
import { Printer } from '@/interfaces-and-classes/printer/printers';
import { showToast } from '@/toast';
import { onMounted, ref } from 'vue';

const allPrinters = ref<Printer[]>([]);

const printerRepository = new PrinterRepository()
const printer = new PrinterService(printerRepository)
const loadAllPrintersInfo = async () => {
  try {
    await printer.getAllPrintersInfo();
    allPrinters.value = printer.expGetAllPrintersInfo();
    showToast("Успешно", "success", 7000);
  } catch {
    showToast("Нет ответа от сервера", "danger", 7000);
  }
}

const printerBrand = ref('')
const printerBrandEdit = ref('')
const printerArtical = ref('')
const printerArticalEdit = ref('')
const printerSpeed = ref('')
const printerSpeedEdit = ref('')
const printerIdEdit = ref('')

const setPrinterInfo = async () => {
  try {
    if (printerArtical.value && printerBrand.value && printerSpeed.value && Number(printerSpeed.value) > 0) {
      const newPrinter = new Printer(printerBrand.value, printerArtical.value, Number(printerSpeed.value));
      await printer.setPrinterInfo(newPrinter);
      await printer.getAllPrintersInfo();
      allPrinters.value = printer.expGetAllPrintersInfo();
      printerBrand.value = '';
      printerArtical.value = '';
      printerSpeed.value = '';
      const smalls = document.querySelectorAll('small');
      smalls.forEach(small => {
        small.style.display = 'none'
      });
      return
    }
    if (printerArtical.value === '') {
      const small = document.getElementById('artical-small') as HTMLElement;
      small.style.display = 'block';
    } else {
      const small = document.getElementById('artical-small') as HTMLElement;
      small.style.display = 'none';
    }
    if (printerBrand.value === '') {
      const small = document.getElementById('brand-small') as HTMLElement;
      small.style.display = 'block';
    } else {
      const small = document.getElementById('brand-small') as HTMLElement;
      small.style.display = 'none';
    }
    if (printerSpeed.value === '') {
      const small = document.getElementById('speed-small') as HTMLElement;
      small.textContent = 'Заполните это поле'
      small.style.display = 'block';
    } else if (Number(printerSpeed.value) < 1) {
      const small = document.getElementById('speed-small') as HTMLElement;
      small.textContent = 'Скорость не может быть неположительной'
      small.style.display = 'block';
    } else {
      const small = document.getElementById('speed-small') as HTMLElement;
      small.style.display = 'block';
    }
  } catch {
    showToast("Не удалось добавить принтер", "danger", 7000);
  }
};

const updatePrinterInfo = async () => {
  try {
    const newPrinter = new Printer(printerBrandEdit.value, printerArticalEdit.value, Number(printerSpeedEdit.value));
    await printer.updatePrinterInfo(printerIdEdit.value, newPrinter);
    await printer.getAllPrintersInfo();
    allPrinters.value = printer.expGetAllPrintersInfo();
    const edit = document.getElementById('edit') as HTMLDialogElement;
    edit.close();
    printerBrandEdit.value = '';
    printerArticalEdit.value = '';
    printerSpeedEdit.value = '';
    printerIdEdit.value = '';
  } catch {
    showToast("Не удалось изменить принтер", "danger", 7000);
  }
}

const deletePrinterInfo = async (printerId: string) => {
  try {
    await printer.deletePrinterInfo(printerId);
    await printer.getAllPrintersInfo();
    allPrinters.value = printer.expGetAllPrintersInfo();
  } catch {
    showToast("Не удалось удалить принтер", "danger", 7000);
  }
}

const editPrinter = (printer: Printer) => {
  printerArticalEdit.value = printer.artical;
  printerBrandEdit.value = printer.brand;
  printerSpeedEdit.value = String(printer.speed);
  printerIdEdit.value = printer.id;
  const edit = document.getElementById('edit') as HTMLDialogElement;
  edit.showModal()
}

const closeEditPrinter = () => {
  printerBrandEdit.value = '';
  printerArticalEdit.value = '';
  printerSpeedEdit.value = '';
  const edit = document.getElementById('edit') as HTMLDialogElement;
  edit.close()
}

onMounted(loadAllPrintersInfo);
</script>

<template>
  <h1>Принтеры</h1>
  <div class="main-div">
    <div class="add-form-div">
      <form @submit.prevent="setPrinterInfo" class="add-form">
        <label>Артикул<input v-model="printerArtical" type="text"><small id="artical-small">Заполните это
            поле</small></label>
        <label>Бренд<input v-model="printerBrand" type="text"><small id="brand-small">Заполните это поле</small></label>
        <label>Скорость<input v-model="printerSpeed" type="number"><small id="speed-small">Заполните это
            поле</small></label>
        <button type="submit">Добавить</button>
      </form>
    </div>
    <div class="all-items">
      <div v-for="printer in allPrinters" :key="printer.id" class="item" :class="{ 'busy': printer.plasticCoil?.id }">
        <p class="main-title">{{ printer.artical }} <span>({{ printer.brand
            }})</span></p>
        <div class="metrics">
          <p class="metric"><span>{{ printer.speed }} м/с</span>скорость печати</p>
          <p class="metric"><span v-if="printer.plasticCoil?.id"
              :class="{ green: printer.plasticCoil.color === 'Зеленый', red: printer.plasticCoil.color === 'Красный', blue: printer.plasticCoil.color === 'Синий', black: printer.plasticCoil.color === 'Черный', blueviolet: printer.plasticCoil.color === 'Фиолетовый' }">{{
                printer.plasticCoil.color }} ({{
                printer.plasticCoil.material
              }})</span><span v-else>-</span>катушка</p>
        </div>
        <div class="actions">
          <button type="button" v-if="!printer.plasticCoil?.id" @click="editPrinter(printer)">Редактировать</button>
          <button type="button" @click="deletePrinterInfo(printer.id)" v-if="!printer.plasticCoil?.id"
            class="delete">Удалить</button>
          <p v-else class="info">Удалите катушку, чтобы управлять принтером</p>
        </div>
      </div>
      <p class="info" v-if="!allPrinters.length">Принтеров для печати нет</p>
    </div>
  </div>
  <dialog id="edit" aria-labelledby="edit">
    <div class="edit-title">
      <p id="edit">Редактирование</p>
      <svg width="16px" height="16px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        @click="closeEditPrinter()">
        <path d="M16 8L8 16M8.00001   8L16 16" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
          stroke-linejoin="round" />
      </svg>
    </div>
    <form autocomplete="off" id="edit-form" class="add-form" @submit.prevent="updatePrinterInfo">
      <label>Артикул<input type="text" v-model="printerArticalEdit">
        <small id="e-artical-small">Заполните это поле</small></label>
      <label>Бренд<input type="text" v-model="printerBrandEdit">
        <small id="e-brand-small">Заполните это поле</small>
      </label>
      <label>Скорость<input type="number" v-model="printerSpeedEdit">
        <small id="e-speed-small">Заполните это поле</small></label>
      <button type="submit">Сохранить</button>
    </form>
  </dialog>
</template>

<style></style>