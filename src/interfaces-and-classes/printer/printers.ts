import { showToast } from "@/toast"
import { CoilRepository, CoilService } from "../coil/coil-repository"
import { PlasticCoil, type PlasticCoilInterface } from "../coil/coils"
import { FigureRepository, FigureService } from "../figure/figure-repository"
import { Figure, type FigureInterface } from "../figure/figures"
import { PrinterError } from "../printer-errors"
import { PrinterRepository, PrinterService } from "./printer-repository"


export interface PrinterInterface {
    id: string,
    brand: string,
    artical: string,
    speed: number,
    plasticCoil: PlasticCoilInterface | null,
    queue: FigureInterface[],
    currentFigure: FigureInterface | null,
    progress: number,
    error: string | null;

    putPlasticCoil(plasticCoil: PlasticCoil): void,
    removePlasticCoil(): void,

    addFigureToQueue(figure: Figure): void,
    removeFigureFromQueue(figure: Figure): void,

    start(callback: (
        error: PrinterError | null,
        success: Figure | null,
    ) => void, printerId: string): void,
    stop(): void
}

export class Printer implements PrinterInterface {
    readonly id: string
    plasticCoil: PlasticCoil | null;
    queue: Figure[];
    currentFigure: Figure | null;
    progress: number;
    error: string | null;

    constructor(public brand: string, public artical: string, public speed: number) {
        this.id = String(Math.trunc(Math.random() * 10000000));
        this.plasticCoil = null
        this.queue = []
        this.currentFigure = null
        this.progress = 0
        this.error = null;
    }

    putPlasticCoil(plasticCoil: PlasticCoil): void {
        if (this.plasticCoil) {
            throw new Error('Невозможно установить катушку в заряженный принтер');
        }
        this.plasticCoil = plasticCoil

    }

    removePlasticCoil(): void {
        if (this.currentFigure) {
            throw new Error('Невозможно снять катушку, пока идет печать');
        }
        this.plasticCoil = null
    }

    addFigureToQueue(figure: Figure): void {
        this.queue.push(figure)
    }

    removeFigureFromQueue(figure: Figure): void {
        if (this.currentFigure && this.currentFigure === figure) {
            throw new Error(`Невозможно удалить модель ${figure.name}`);
        }
        this.queue = this.queue.filter(f => f.id != figure.id);
    }

    start(callback: (
        error: PrinterError | null,
        success: Figure | null
    ) => void, printerId: string): void {
        if (!this.plasticCoil) {
            throw new Error('Нет установленной катушки с пластиком');
        }
        
        if (this.queue.length === 0) {
            throw new Error('Очередь печати пуста');
        }

        const figureRepository = new FigureRepository()
        const figure = new FigureService(figureRepository)
        const currentFigureInQueue = this.queue[0] as Figure;
        this.currentFigure = currentFigureInQueue;
        const newFigure = new Figure(currentFigureInQueue.name, Number(currentFigureInQueue.perimeter))
        
        let usedPlascticCoil: number = 0;
        const totalPlasticCoilNeeded: number = newFigure.perimeter;
        let remaininglength: number = newFigure.perimeter
        
        if (remaininglength > this.plasticCoil.length) {
            throw new PrinterError('Не хватает пластика', newFigure, newFigure.perimeter);
        }

        showToast(`Фигура "${newFigure.name}" направлена на печать`, "info", 7000);

        const coilRepository = new CoilRepository()
        const coil = new CoilService(coilRepository)


        const printerRepository = new PrinterRepository()
        const printer = new PrinterService(printerRepository)

        const interval = setInterval(() => {
            try {
                usedPlascticCoil += this.speed;
                if (this.plasticCoil) this.plasticCoil.length -= Math.min(this.speed, remaininglength);
                this.progress = Math.min((usedPlascticCoil / totalPlasticCoilNeeded) * 100, 100);
                printer.updatePrinterInfo(printerId, this)
                remaininglength -= Math.min(this.speed, remaininglength);
                const currentCoil = this.plasticCoil as PlasticCoil;
                const newCoil = new PlasticCoil(currentCoil.material, currentCoil.color, Number(currentCoil.length))
                if (usedPlascticCoil >= totalPlasticCoilNeeded) {
                    clearInterval(interval);
                    newFigure.created = new Date();
                    if (this.plasticCoil) newFigure.color = this.plasticCoil.color;
                    figure.updateFigurerInfo(currentFigureInQueue.id, newFigure)
                    this.currentFigure = null;
                    this.queue.shift()
                    this.progress = 0
                    callback(null, newFigure);
                    if (this.queue.length > 0) {
                        this.start(callback, printerId);
                    } else {
                        showToast('Фигурки успешно напечатаны', "success", 7000);
                        this.currentFigure = null;
                        coil.updateCoilInfo(currentCoil.id, newCoil)
                    }
                }
            } catch (error) {
                clearInterval(interval);
                if (error instanceof PrinterError) {
                    callback(error, null);
                } else {
                    throw error;
                }
            }
        }, 1000);
    }

    stop(): void {
        if (!this.currentFigure) {
            console.log('Печать не запущена.');
        } else {
            console.log(`Печать фигуры ${this.currentFigure.name} остановлена.`);
            this.currentFigure = null;
        }
    }
}