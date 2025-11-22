<script setup lang="ts">
import { CoilRepository, CoilService } from '@/interfaces-and-classes/coil/coil-repository';
import { PlasticCoil } from '@/interfaces-and-classes/coil/coils';
import { FigureRepository, FigureService } from '@/interfaces-and-classes/figure/figure-repository';
import { Figure } from '@/interfaces-and-classes/figure/figures';
import { PrinterRepository, PrinterService } from '@/interfaces-and-classes/printer/printer-repository';
import { Printer } from '@/interfaces-and-classes/printer/printers';
import { showToast } from '@/toast';
import { onMounted, onUpdated, ref } from 'vue';
import PrintersList from './PrintersList.vue';


const allCoils = ref<PlasticCoil[]>([]);

const coilRepository = new CoilRepository()
const coil = new CoilService(coilRepository)
const loadAllCoilsInfo = async () => {
  await coil.getAllCoilsInfo();
  allCoils.value = coil.exportCoilsInfo();
}

const allPrinters = ref<Printer[]>([]);

const printerRepository = new PrinterRepository()
const printer = new PrinterService(printerRepository)
const loadAllPrintersInfo = async () => {
  try {
    await printer.getAllPrintersInfo();
    allPrinters.value = printer.expGetAllPrintersInfo();
  } catch {
    showToast("Нет ответа от сервера", "danger", 7000);
  }
}

const allFigures = ref<Figure[]>([]);

const figureRepository = new FigureRepository()
const figure = new FigureService(figureRepository)
const loadAllFiguresInfo = async () => {
  await figure.getAllFiguresInfo();
  allFigures.value = figure.exportFigureInfo();
}

const occupiedCoils = ref<PlasticCoil[]>([]);
const occupiedPrinters = ref<Printer[]>([]);

const loadOccupiedCoils = async () => {
  await coil.getAllCoilsInfo();
  occupiedCoils.value = coil.exportCoilsInfo().filter(coil => !isOccupiedCoil(coil, allPrinters.value));
}

const loadOccupiedPrinters = async () => {
  await printer.getAllPrintersInfo();
  occupiedPrinters.value = printer.expGetAllPrintersInfo().filter(printer => !printer.currentFigure);
}

const isOccupiedCoil = (coil: PlasticCoil, allPrinters: Printer[]) => {
  return allPrinters.some(printer => {
    return printer.plasticCoil && printer.plasticCoil.id === coil.id;
  });
}

const deleteCoilFromPrinter = async (fromPrinter: Printer) => {
  try {
    const queue = fromPrinter.queue;
    const newPrinter = new Printer(fromPrinter.brand, fromPrinter.artical, Number(fromPrinter.speed));
    newPrinter.removePlasticCoil();
    queue.forEach(figure => {
      newPrinter.addFigureToQueue(figure);
    })
    await printer.updatePrinterInfo(fromPrinter.id, newPrinter);
    await loadAllPrintersInfo();
    await loadOccupiedCoils();
  } catch {
    showToast("Не удалось удалить катушку", "danger", 7000);
  }
}

const coilAdd = ref<PlasticCoil>()

const addCoilToPrinter = async (toPrinter: Printer, coilColor: PlasticCoil | undefined) => {
  if (coilColor != undefined) {
    try {
      const queue = toPrinter.queue;
      const newPrinter = new Printer(toPrinter.brand, toPrinter.artical, Number(toPrinter.speed));
      newPrinter.putPlasticCoil(coilColor);
      queue.forEach(figure => {
        newPrinter.addFigureToQueue(figure);
      })
      await printer.updatePrinterInfo(toPrinter.id, newPrinter);
      await loadAllPrintersInfo();
      await loadOccupiedCoils();
      coilAdd.value = undefined;
    } catch {
      showToast("Не удалось установить катушку", "danger", 7000);
    }
  }
}

const createdFigures = ref<Figure[]>([])
const printingFigures = ref<Figure[]>([])

const loadFigureListsInfo = async () => {
  await figure.getAllFiguresInfo();
  printingFigures.value = figure.exportFigureInfo().filter(figure => isOccupiedFigure(figure, allPrinters.value));
  createdFigures.value = figure.exportFigureInfo().filter(figure => !figure.created && !isOccupiedFigure(figure, allPrinters.value))
}

const isOccupiedFigure = (figure: Figure, allPrinters: Printer[]) => {
  return allPrinters.some(printer => {
    return printer.currentFigure && printer.currentFigure.id === figure.id;
  });
}

const isOccupiedFigureQueue = (figure: Figure, allPrinters: Printer[]): Printer | null => {
  for (const printer of allPrinters) {
    if (printer.queue.some(item => item.id === figure.id)) {
      return printer;
    }
  }
  return null;
}
const printerSelect = ref<Printer>();

const addFigureToQueue = async (addFigure: Figure) => {
  if (printerSelect.value != undefined) {
    try {
      const queue = printerSelect.value.queue;
      const plasticCoil = printerSelect.value.plasticCoil;
      const newPrinter = new Printer(printerSelect.value.brand, printerSelect.value.artical, Number(printerSelect.value.speed));
      queue.forEach(figure => {
        newPrinter.addFigureToQueue(figure);
      })
      newPrinter.addFigureToQueue(addFigure);
      if (plasticCoil != null) newPrinter.putPlasticCoil(plasticCoil);
      await printer.updatePrinterInfo(printerSelect.value.id, newPrinter);
      await loadAllPrintersInfo();
      printerSelect.value = undefined;
    } catch {
      showToast("Не удалось поставить в очередь", "danger", 7000);
    }
  }
}

const deleteFigureFromQueue = async (deleteFigure: Figure) => {
  if (isOccupiedFigureQueue(deleteFigure, allPrinters.value) != null) {
    try {
      const printerSelect = isOccupiedFigureQueue(deleteFigure, allPrinters.value) as Printer;
      const queue = printerSelect.queue;
      const plasticCoil = printerSelect.plasticCoil;
      const newPrinter = new Printer(printerSelect.brand, printerSelect.artical, Number(printerSelect.speed));
      queue.forEach(figure => {
        newPrinter.addFigureToQueue(figure);
      })
      newPrinter.removeFigureFromQueue(deleteFigure);
      if (plasticCoil != null) newPrinter.putPlasticCoil(plasticCoil);
      await printer.updatePrinterInfo(printerSelect.id, newPrinter);
      await loadAllPrintersInfo();
    } catch {
      showToast("Не удалось удалить из очереди", "danger", 7000);
    }
  }
}

const startPrint = async (printPrinter: Printer) => {
  try {
    const queue = printPrinter.queue;
    const plasticCoil = printPrinter.plasticCoil;
    const newPrinter = new Printer(printPrinter.brand, printPrinter.artical, Number(printPrinter.speed));
    queue.forEach(figure => {
      newPrinter.addFigureToQueue(figure);
    })
    if (plasticCoil != null) newPrinter.putPlasticCoil(plasticCoil);
    newPrinter.start(async (error, success) => {
      if (error) {
        showToast(`${error.message}`, "danger", 7000)
      } else {
        showToast(`${success}`, "success", 7000)
      }
      await printer.updatePrinterInfo(printPrinter.id, newPrinter);
      loadOccupiedPrinters();
      loadAllPrintersInfo();
      loadOccupiedCoils();
      loadAllFiguresInfo();
      loadFigureListsInfo();
      loadAllCoilsInfo();
    }, printPrinter.id)
  } catch {
    console.log('dsds')
    showToast("Не удалось начать печать", "danger", 7000);
  }
}

onMounted(loadAllCoilsInfo);
onMounted(loadAllFiguresInfo);
onMounted(loadAllPrintersInfo);
onMounted(loadOccupiedCoils);
onMounted(loadOccupiedPrinters);
onMounted(loadFigureListsInfo);

onUpdated(loadAllPrintersInfo)

</script>

<template>
  <div>
    <h1>Главная страница</h1>
    <div>
      <div>
        <h2>Принтеры</h2>
        <PrintersList :all-printers="allPrinters" :occupied-coils="occupiedCoils" :coil-color="coilAdd"
          @add="addCoilToPrinter" @delete="deleteCoilFromPrinter" @start="startPrint" />
      </div>
      <div>
        <h2>Фигуры</h2>
        <div class="all-items main">
          <div v-for="figure in createdFigures" :key="figure.id" class="item">
            <p class="main-title">{{ figure.name }}</p>
            <div class="metrics main">
              <p class="metric"><span>{{ figure.perimeter }} м</span>периметр</p>
              <div class="metric main"><span v-if="isOccupiedFigureQueue(figure, allPrinters)">{{
                isOccupiedFigureQueue(figure, allPrinters)?.artical }}</span><label v-else><select
                    v-model="printerSelect">
                    <option value=undefined selected disabled>-- Выберете принтер --</option>
                    <option v-for="printer in allPrinters" :key="printer.id" :value="printer">
                      {{ printer.artical }} ({{
                        printer.brand }})</option>
                  </select><small id="color-small">Выберете принтер</small></label>принтер
                <button type="button" v-if="!isOccupiedFigureQueue(figure, allPrinters)"
                  @click="addFigureToQueue(figure)">Добавить в очередь</button>
                <button type="button" v-else class="delete" @click="deleteFigureFromQueue(figure)">Удалить из
                  очереди</button>
              </div>
            </div>
          </div>
          <p class="info" v-if="!createdFigures.length">Созданных фигур нет</p>
        </div>
        <div>
          <h2>Катушки</h2>
          <div class="all-items main">
            <div v-for="coil in allCoils" :key="coil.id" class="item">
              <p class="main-title">{{ coil.color }} <span>({{ coil.material }})</span></p>
              <div class="metrics">
                <p class="metric"><span>{{ coil.length }} м</span>длина</p>
              </div>
              <div class="actions">
              </div>
            </div>
            <p class="info" v-if="!allCoils.length">Катушек с пластиком нет</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.all-items.main {
  flex-direction: row;
  max-width: 100%;
  margin: 10px 0 25px;
}

.all-items.main .item {
  max-width: max-content;
  min-width: 300px;
}

.metrics.main {
  flex-direction: column;
  gap: 30px;
  margin-top: 30px;
}

.metric.queue {
  gap: 10px;
}

.metric.main button {
  margin-top: 10px;
}

.in-queue {
  color: var(--main-text-color);
  border: 1px solid var(--main-text-color);
  width: max-content;
  min-height: 4rem;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 15px;
}

.in-queue.active {
  color: var(--main-accent-color);
  border: 1px solid var(--main-accent-color);
}

@media (max-width: 660px) {
  .all-items.main .item {
    min-width: 100%;
  }
}
</style>