<script setup lang="ts">
import { FigureRepository, FigureService } from '@/interfaces-and-classes/figure/figure-repository';
import { Figure } from '@/interfaces-and-classes/figure/figures';
import { PrinterRepository, PrinterService } from '@/interfaces-and-classes/printer/printer-repository';
import type { Printer } from '@/interfaces-and-classes/printer/printers';
import { showToast } from '@/toast';
import { onMounted, ref } from 'vue';
import CreatedFiguresList from '@/components/CreatedFiguresList.vue';

const createdSort = ref(false)
const printingSort = ref(false)
const printedSortName = ref(false)
const printedSortDate = ref(false)

const allPrinters = ref<Printer[]>([]);

const printerRepository = new PrinterRepository()
const printer = new PrinterService(printerRepository)
const loadAllPrintersInfo = async () => {
    await printer.getAllPrintersInfo();
    allPrinters.value = printer.expGetAllPrintersInfo();
}

const allFigures = ref<Figure[]>([]);

const figureRepository = new FigureRepository()
const figure = new FigureService(figureRepository)
const loadAllFiguresInfo = async () => {
    try {
        await figure.getAllFiguresInfo();
        allFigures.value = figure.exportFigureInfo();
        showToast("Успешно", "success", 7000);
    } catch {
        showToast("Нет ответа от сервера", "danger", 7000);
    }
}

const figureName = ref('')
const figurePerimeter = ref('')

const printingFigures = ref<Figure[]>([])
const printedFigures = ref<Figure[]>([])
const createdFigures = ref<Figure[]>([])

const loadFigureListsInfo = async () => {
    await figure.getAllFiguresInfo();
    printingFigures.value = figure.exportFigureInfo().filter(figure => isOccupied(figure, allPrinters.value));
    printedFigures.value = figure.exportFigureInfo().filter(figure => figure.created)
    createdFigures.value = figure.exportFigureInfo().filter(figure => !figure.created && !isOccupied(figure, allPrinters.value))
}

const setFigureInfo = async () => {
    try {
        if (figureName.value && figurePerimeter.value && Number(figurePerimeter.value) > 0) {
            const newFigure = new Figure(figureName.value, Number(figurePerimeter.value));
            await figure.setFigureInfo(newFigure);
            await figure.getAllFiguresInfo();
            allFigures.value = figure.exportFigureInfo();
            loadFigureListsInfo();
            figureName.value = '';
            figurePerimeter.value = '';
            const smalls = document.querySelectorAll('small');
            smalls.forEach(small => {
                small.style.display = 'none'
            });
            return
        }
        if (figureName.value === '') {
            const small = document.getElementById('name-small') as HTMLElement;
            small.style.display = 'block';
        } else {
            const small = document.getElementById('name-small') as HTMLElement;
            small.style.display = 'none';
        }
        if (figurePerimeter.value === '') {
            const small = document.getElementById('perimeter-small') as HTMLElement;
            small.textContent = 'Заполните это поле'
            small.style.display = 'block';
        } else if (Number(figurePerimeter.value) < 1) {
            const small = document.getElementById('perimeter-small') as HTMLElement;
            small.textContent = 'Периметр не может быть неположительным'
            small.style.display = 'block';
        } else {
            const small = document.getElementById('perimeter-small') as HTMLElement;
            small.style.display = 'block';
        }
    } catch {
        showToast("Не удалось добавить фигуру", "danger", 7000);
    }
};

const deleteFigureInfo = async (figureId: string, deleteFigures: Figure[]) => {
    createdFigures.value = deleteFigures.filter(figure => figure.id != figureId)
    try {
        await figure.deleteFigureInfo(figureId);
        await figure.getAllFiguresInfo();
        allFigures.value = figure.exportFigureInfo();
        loadFigureListsInfo();
    } catch {
        showToast("Не удалось удалить фигуру", "danger", 7000);
    }
}

const copyFigure = async (cloneFigure: Figure) => {
    try {
        const newFigure = new Figure(cloneFigure.name, Number(cloneFigure.perimeter));
        await figure.setFigureInfo(newFigure);
        await figure.getAllFiguresInfo();
        allFigures.value = figure.exportFigureInfo();
        loadFigureListsInfo();
        loadFigureListsInfo();
    } catch {
        showToast("Не удалось копировать фигуру", "danger", 7000);
    }
}

const createdFiguresSortByName = (figures: Figure[]) => {
    createdFigures.value = figures.sort((a, b) => {
        const aValue = String(a['name']).toLowerCase();
        const bValue = String(b['name']).toLowerCase();
        if (aValue < bValue) {
            return -1;
        }
        if (aValue > bValue) {
            return 1;
        }
        return 0;
    })
}

const printingFiguresSortByName = () => {
    printingFigures.value = printingFigures.value.sort((a, b) => {
        const aValue = String(a['name']).toLowerCase();
        const bValue = String(b['name']).toLowerCase();
        if (aValue < bValue) {
            return -1;
        }
        if (aValue > bValue) {
            return 1;
        }
        return 0;
    })
}

const printedFiguresSortByName = () => {
    printedFigures.value = printedFigures.value.sort((a, b) => {
        const aValue = String(a['name']).toLowerCase();
        const bValue = String(b['name']).toLowerCase();
        if (aValue < bValue) {
            return -1;
        }
        if (aValue > bValue) {
            return 1;
        }
        return 0;
    })
}

const printedFiguresSortByDate = () => {
    printedFigures.value = printedFigures.value.sort((a, b) => {
        const aDate = new Date(a['created'] as unknown as string);
        const bDate = new Date(b['created'] as unknown as string);
        return bDate.getTime() - aDate.getTime();
    })
}

const isOccupied = (figure: Figure, allPrinters: Printer[]) => {
    return allPrinters.some(printer => {
        return printer.currentFigure && printer.currentFigure.id === figure.id;
    });
}

onMounted(loadAllFiguresInfo)
onMounted(loadAllPrintersInfo)
onMounted(loadFigureListsInfo)
</script>

<template>
    <h1>Фигуры</h1>
    <div class="main-div">
        <div class="add-form-div">
            <form @submit.prevent="setFigureInfo" class="add-form">
                <label>Название<input v-model="figureName" type="text"><small id="name-small">Заполните это
                        поле</small></label>
                <label>Периметр<input v-model="figurePerimeter" type="number"><small id="perimeter-small">Заполните это
                        поле</small></label>
                <button type="submit">Добавить</button>
            </form>
        </div>
        <div class="all-items">
            <div class="big-item">
                <CreatedFiguresList :created-sort="createdSort" :created-figures="createdFigures" @copy="copyFigure" @delete="deleteFigureInfo" @sort="createdFiguresSortByName"/>
                <div class="list-title">
                    <h2>Фигуры в печати</h2>
                    <div>
                        <span v-if="printingSort" @click="loadFigureListsInfo(), printingSort = false">сбросить</span>
                        <span @click="printingFiguresSortByName(), printingSort = true"
                            :class="{ active: printingSort }">по
                            названию</span>
                    </div>
                </div>
                <div v-for="figure in printingFigures" :key="figure.id" class="item">
                    <p class="main-title">{{ figure.name }} <span class="color-point"
                            :class="{ green: figure.color === 'Зеленый', red: figure.color === 'Красный', blue: figure.color === 'Синий', black: figure.color === 'Черный', blueviolet: figure.color === 'Фиолетовый' }"></span>
                    </p>
                    <div class="metrics">
                        <p class="metric"><span>{{ figure.perimeter }} м</span>периметр</p>
                        <p class="metric"><span v-if="figure.created">{{ figure.created }}</span><span
                                v-else>-</span>дата
                            создания</p>
                    </div>
                    <div class="actions">
                        <p class="info">Дождитесь окончания печати, чтобы управлять</p>
                    </div>
                </div>
                <div v-if="!printingFigures.length">
                    <p class="info">Фигур в печати нет</p>
                </div>
                <div class="list-title">
                    <h2>Готовые фигуры</h2>
                    <div>
                        <span v-if="printedSortName || printedSortDate"
                            @click="loadFigureListsInfo(), printedSortName = false, printedSortDate = false">сбросить</span>
                        <span @click="printedFiguresSortByName(), printedSortName = true, printedSortDate = false"
                            :class="{ active: printedSortName }">по
                            названию</span>
                        <span @click="printedFiguresSortByDate(), printedSortDate = true, printedSortName = false"
                            :class="{ active: printedSortDate }">по
                            дате</span>
                    </div>
                </div>
                <div v-for="figure in printedFigures" :key="figure.id" class="item">
                    <p class="main-title">{{ figure.name }} <span class="color-point"
                            :class="{ green: figure.color === 'Зеленый', red: figure.color === 'Красный', blue: figure.color === 'Синий', black: figure.color === 'Черный', blueviolet: figure.color === 'Фиолетовый' }"></span>
                    </p>
                    <div class="metrics">
                        <p class="metric"><span>{{ figure.perimeter }} м</span>периметр</p>
                        <p class="metric"><span v-if="figure.created">{{ figure.created }}</span><span
                                v-else>-</span>дата
                            создания</p>
                    </div>
                    <div class="actions">
                        <button type="button" @click="copyFigure(figure)">Создать копию</button>
                    </div>
                </div>
                <div v-if="!printedFigures.length">
                    <p class="info">Готовых фигур нет</p>
                </div>
            </div>
        </div>
    </div>
</template>

<style>
.color-point {
    display: block;
    width: 2rem;
    height: 2rem;
    border-radius: 1rem;
}

.color-point.blue {
    background-color: blue;
}

.color-point.red {
    background-color: red;
}

.color-point.black {
    background-color: black;
}

.color-point.green {
    background-color: green;
}

.color-point.blueviolet {
    background-color: blueviolet;
}

.list-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 25px;
}

.list-title>div {
    display: flex;
    gap: 10px;
}

.list-title>div span {
    color: var(--else-text-color-50);
    cursor: pointer;
    transition: 0.2s;
}

.list-title>div span.active {
    color: var(--main-accent-color);
}

.list-title>div span:hover {
    color: var(--main-text-color);
}
</style>