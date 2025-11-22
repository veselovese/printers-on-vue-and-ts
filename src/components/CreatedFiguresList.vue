<script setup lang="ts">
import type { Figure } from '@/interfaces-and-classes/figure/figures';
import { ref } from 'vue';


interface Props {
    createdSort: boolean
    createdFigures: Figure[]
}
const props = defineProps<Props>();

interface Emits {
    (e: 'load'): void
    (e: 'sort', createdFigures: Figure[]): void
    (e: 'copy', figure: Figure): void
    (e: 'delete', figureId: string, createdFigures: Figure[]): void
    (e: 'createdSort', value: boolean): void
}

defineEmits<Emits>();

const figures = ref<Figure[]>(props.createdFigures);
console.log(props.createdFigures);


const sort = () => {
    figures.value.sort((a, b) => a.name.localeCompare(b.name));
}

</script>

<template>
    <div class="list-title">
        <h2>Созданные фигуры</h2>
        <div>
            <span v-if="createdSort" @click="$emit('load'), $emit('createdSort', false)">сбросить</span>
            <span @click="sort, $emit('createdSort', true)" :class="{ active: createdSort }" class="sort">по
                названию</span>
        </div>
    </div>
    <div v-for="figure in figures" :key="figure.id" class="item">
        <p class="main-title">{{ figure.name }}</p>
        <div class="metrics">
            <p class="metric"><span class="perimeter">{{ figure.perimeter }} м</span>периметр</p>
            <p class="metric"><span v-if="figure.created">{{ figure.created }}</span><span v-else
                    class="created">-</span>дата
                создания</p>
        </div>
        <div class="actions">
            <button type="button" @click="$emit('copy', figure)">Создать копию</button>
            <button type="button" :id="'delete-' + figure.id"
                @click="$emit('delete', figure.id, createdFigures)">Удалить</button>
        </div>
    </div>
    <div v-if="!createdFigures.length">
        <p class="info">Созданных фигур нет</p>
    </div>
</template>