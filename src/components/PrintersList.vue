<script setup lang="ts">
import { PlasticCoil } from '@/interfaces-and-classes/coil/coils';
import type { Printer } from '@/interfaces-and-classes/printer/printers';
import { ref } from 'vue';

interface Props {
    allPrinters: Printer[]
    occupiedCoils: PlasticCoil[]
    coilColor: PlasticCoil | undefined
}

interface Emits {
    (e: 'add', printer: Printer, coil: PlasticCoil | undefined): void
    (e: 'delete', printer: Printer): void
    (e: 'start', printer: Printer): void
}

defineProps<Props>();
defineEmits<Emits>();

const coilColorOnPage = ref<PlasticCoil>();

</script>

<template>
    <div class="all-items main">
        <div v-for="printer in allPrinters" :key="printer.id" class="item" :class="{ 'busy': printer.plasticCoil?.id }">
            <p class="main-title artical">{{ printer.artical }} <span class="brand">({{ printer.brand
                    }})</span></p>
                    <span v-if="printer.error" class="error">{{ printer.error }}</span>
            <div class="metrics main">
                <div class="metric main"><span v-if="printer.plasticCoil?.id"
                        :class="{ green: printer.plasticCoil.color === 'Зеленый', red: printer.plasticCoil.color === 'Красный', blue: printer.plasticCoil.color === 'Синий', black: printer.plasticCoil.color === 'Черный', blueviolet: printer.plasticCoil.color === 'Фиолетовый' }">{{
                            printer.plasticCoil.color }} ({{
                            printer.plasticCoil.material
                        }}) | {{ printer.plasticCoil.length }} м</span>
                    <label v-else><select v-model="coilColorOnPage">
                            <option value=undefined selected disabled>-- Выберете катушку --</option>
                            <option v-for="coil in occupiedCoils" :key="coil.id" :value="coil"
                                :class="{ green: coil.color === 'Зеленый', red: coil.color === 'Красный', blue: coil.color === 'Синий', black: coil.color === 'Черный', blueviolet: coil.color === 'Фиолетовый' }">
                                {{ coil.color }} ({{
                                    coil.material }})</option>
                        </select><small id="color-small">Выберете катушку</small></label>катушка
                    <button type="button" v-if="!printer.plasticCoil?.id"
                        @click="$emit('add', printer, coilColorOnPage)">Установить
                        катушку</button>
                    <button type="button" v-else class="delete" @click="$emit('delete', printer)">Удалить
                        катушку</button>
                </div>
                <div class="metric queue">
                    <div v-for="figure in printer.queue" :key="figure.id">
                        <p class="in-queue">{{ figure.name }} ({{ figure.perimeter }} м)</p>
                    </div>
                    <p class="info" v-if="!printer.queue.length">Фигрур в очереди нет</p>
                    <button type="button" v-if="printer.queue.length && printer.progress == 0"
                        @click="$emit('start', printer)" :id="'printer-status-' + printer.id">Начать печать</button>
                    <button disabled type="button" v-if="printer.progress" class="progress">{{ printer.progress }}%</button>
                </div>
            </div>
        </div>
        <p class="info" v-if="!allPrinters.length">Притеров для печати нет</p>
    </div>
</template>