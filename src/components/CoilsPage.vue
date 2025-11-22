<script setup lang="ts">
import { CoilRepository, CoilService } from '@/interfaces-and-classes/coil/coil-repository';
import { PlasticCoil } from '@/interfaces-and-classes/coil/coils';
import type { Printer } from '@/interfaces-and-classes/printer/printers';
import { showToast } from '@/toast';
import { onMounted, ref } from 'vue';

interface Props {
    allPrinters: Printer[]
}

const allCoils = ref<PlasticCoil[]>([]);

const coilRepository = new CoilRepository()
const coil = new CoilService(coilRepository)
const loadAllCoilsInfo = async () => {
    try {
        await coil.getAllCoilsInfo();
        allCoils.value = coil.exportCoilsInfo();
        showToast("Успешно", "success", 7000);
    } catch {
        showToast("Нет ответа от сервера", "danger", 7000);
    }
}

const coilMaterial = ref('')
const coilColor = ref('')
const coilLength = ref('')

const setCoilInfo = async () => {
    try {
        if (coilMaterial.value && coilColor.value && coilLength.value && Number(coilLength.value) > 0) {
            const newCoil = new PlasticCoil(coilMaterial.value, coilColor.value, Number(coilLength.value));
            await coil.setCoilInfo(newCoil);
            await coil.getAllCoilsInfo();
            allCoils.value = coil.exportCoilsInfo();
            coilMaterial.value = '';
            coilColor.value = '';
            coilLength.value = '';
            const smalls = document.querySelectorAll('small');
            smalls.forEach(small => {
                small.style.display = 'none'
            });
            return
        }
        if (coilMaterial.value === '') {
            const small = document.getElementById('material-small') as HTMLElement;
            small.style.display = 'block';
        } else {
            const small = document.getElementById('material-small') as HTMLElement;
            small.style.display = 'none';
        }
        if (coilColor.value === '') {
            const small = document.getElementById('color-small') as HTMLElement;
            small.style.display = 'block';
        } else {
            const small = document.getElementById('color-small') as HTMLElement;
            small.style.display = 'none';
        }
        if (coilLength.value === '') {
            const small = document.getElementById('length-small') as HTMLElement;
            small.textContent = 'Заполните это поле'
            small.style.display = 'block';
        } else if (Number(coilLength.value) < 1) {
            const small = document.getElementById('length-small') as HTMLElement;
            small.textContent = 'Длина не может быть неположительной'
            small.style.display = 'block';
        } else {
            const small = document.getElementById('length-small') as HTMLElement;
            small.style.display = 'block';
        }
    } catch {
        showToast("Не удалось добавить катушку", "danger", 7000);
    }
};

const deleteCoilInfo = async (coilId: string) => {
    try {
        await coil.deleteCoilInfo(coilId);
        await coil.getAllCoilsInfo();
        allCoils.value = coil.exportCoilsInfo();
    } catch {
        showToast("Не удалось удалить катушку", "danger", 7000);
    }
}

const isOccupied = (coil: PlasticCoil, allPrinters: Printer[]) => {
    return allPrinters.some(printer => {
        return printer.plasticCoil && printer.plasticCoil.id === coil.id;
    });
}

onMounted(loadAllCoilsInfo);

defineProps<Props>();
</script>

<template>
    <h1>Катушки</h1>
    <div class="main-div">
        <div class="add-form-div">
            <form class="add-form" @submit.prevent="setCoilInfo">
                <label>Материал<input v-model="coilMaterial" type="text"><small id="material-small">Заполните это
                        поле</small></label>
                <label>Цвет<select v-model="coilColor">
                        <option value="" selected disabled>-- Выберете цвет --</option>
                        <option value="Черный">Черный</option>
                        <option value="Красный" style="color: red;">Красный</option>
                        <option value="Синий" style="color: blue;"> Синий</option>
                        <option value="Зеленый" style="color: green;">Зеленый</option>
                        <option value="Фиолетовый" style="color: blueviolet;">Фиолетовый</option>
                    </select><small id="color-small">Выберете цвет</small></label>
                <label>Длина<input type="number" v-model="coilLength">
                    <small id="length-small">Заполните это
                        поле</small></label>
                <button type="submit">Добавить</button>
            </form>
        </div>
        <div class="all-items">
            <div v-for="coil in allCoils" :key="coil.id" class="item">
                <p class="main-title">{{ coil.color }} <span>({{ coil.material }})</span></p>
                <div class="metrics">
                    <p class="metric"><span>{{ coil.length }} м</span>длина</p>
                </div>
                <div class="actions">
                    <button type="button" class="delete" v-if="!isOccupied(coil, allPrinters)"
                        @click="deleteCoilInfo(coil.id)">Удалить</button>
                    <p v-else class="info">Удалите катушку из принтера, чтобы управлять</p>
                </div>
            </div>
            <p class="info" v-if="!allCoils.length">Катушек с пластиком нет</p>
        </div>
    </div>
</template>

<style></style>