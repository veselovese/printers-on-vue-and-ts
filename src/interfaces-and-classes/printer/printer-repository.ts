import { ref } from "vue";
import { Printer } from "./printers";

const allPrinters = ref<Printer[]>([]);

interface PrinterRepositoryInterface {
    getAllPrintersInfo(): Promise<Printer[]>;
    setPrinterInfo(printer: Printer): Promise<Printer[]>
    deletePrinterInfo(printerId: string): Promise<Printer[]>
}

export class PrinterRepository implements PrinterRepositoryInterface {
    async getAllPrintersInfo(): Promise<Printer[]> {
        const response = await fetch('http://localhost:3000/printers', {
            method: 'GET'
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async setPrinterInfo(printer: Printer): Promise<Printer[]> {
        const response = await fetch('http://localhost:3000/printers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify({ id: printer.id, brand: printer.brand, artical: printer.artical, speed: printer.speed, plasticCoil: printer.plasticCoil, queue: printer.queue, currentFigure: printer.currentFigure, progress: printer.progress, error: printer.error })
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async deletePrinterInfo(printerId: string): Promise<Printer[]> {
        const response = await fetch(`http://localhost:3000/printers/${printerId}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async updatePrinterInfo(printerId: string, printer: Printer): Promise<Printer[]> {
        const response = await fetch(`http://localhost:3000/printers/${printerId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                brand: printer.brand, artical: printer.artical, speed: printer.speed, plasticCoil: printer.plasticCoil, queue: printer.queue, currentFigure: printer.currentFigure, progress: printer.progress, error: printer.error
            })

        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }
}

interface PrinterServiceInterface {
    getAllPrintersInfo(): void;
    setPrinterInfo(printer: Printer): void;
    deletePrinterInfo(printerId: string): void;
    updatePrinterInfo(printerId: string, printer: Printer): void;
}

export class PrinterService implements PrinterServiceInterface {
    constructor(public printerRepository: PrinterRepository) { };

    async getAllPrintersInfo(): Promise<void> {
        const response = this.printerRepository.getAllPrintersInfo();
        await response
            .then((printers) => {
                allPrinters.value = printers
            })
            .catch((error) => {
                console.error(error);
                throw new Error(error.message)
            })
    }

    async setPrinterInfo(printer: Printer): Promise<void> {
        const response = this.printerRepository.setPrinterInfo(printer);
        await response
            .then((printers) => {
                allPrinters.value = printers
            })
            .catch((error) => {
                console.error(error);
                throw new Error(error.message)
            })
    }

    async deletePrinterInfo(printerId: string): Promise<void> {
        const response = this.printerRepository.deletePrinterInfo(printerId);
        await response
            .then((printers) => {
                allPrinters.value = printers
            })

            .catch((error) => {
                console.error(error);
                throw new Error(error.message)
            })
    }

    async updatePrinterInfo(printerId: string, printer: Printer): Promise<void> {
        const response = this.printerRepository.updatePrinterInfo(printerId, printer);
        await response
            .then((printers) => {
                allPrinters.value = printers
            })
            .catch((error) => {
                console.error(error);
                throw new Error(error.message)
            })
    }

    expGetAllPrintersInfo(): Printer[] {
        return allPrinters.value
    }
}