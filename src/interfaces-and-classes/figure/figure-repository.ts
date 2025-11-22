import { ref } from "vue";
import type { Figure } from "./figures";

const allFigures = ref<Figure[]>([]);

interface FigureRepositoryInterface {
    getAllFiguresInfo(): Promise<Figure[]>
    setFigureInfo(figure: Figure): Promise<Figure[]>
    deleteFigureInfo(figureId: string): Promise<Figure[]>
}

export class FigureRepository implements FigureRepositoryInterface {
    async getAllFiguresInfo(): Promise<Figure[]> {
        const response = await fetch('http://localhost:3000/figures', {
            method: 'GET'
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async setFigureInfo(figure: Figure): Promise<Figure[]> {
        const response = await fetch('http://localhost:3000/figures', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify({ id: figure.id, name: figure.name, perimeter: figure.perimeter, created: figure.created })
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async deleteFigureInfo(figureId: string): Promise<Figure[]> {
        const response = await fetch(`http://localhost:3000/figures/${figureId}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async updateFigureInfo(figureId: string, figure: Figure): Promise<Figure[]> {
        const response = await fetch(`http://localhost:3000/figures/${figureId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ perimeter: figure.perimeter, color: figure.color, created: figure.created, name: figure.name })

        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }
}

interface FigureServiceInterface {
    getAllFiguresInfo(): void;
    setFigureInfo(figure: Figure): void;
    deleteFigureInfo(figureId: string): void;
}

export class FigureService implements FigureServiceInterface {
    constructor(public FigureRepository: FigureRepository) { };

    async getAllFiguresInfo(): Promise<void> {
        const response = this.FigureRepository.getAllFiguresInfo();
        await response
            .then((Figures) => {
                allFigures.value = Figures
            })
            .catch((error) => {
                console.error(error);
                throw new Error(error.message)
            })
    }

    async setFigureInfo(figure: Figure): Promise<void> {
        const response = this.FigureRepository.setFigureInfo(figure);
        await response
            .then((figures) => {
                allFigures.value = figures
            })
    }

    async deleteFigureInfo(figureId: string): Promise<void> {
        const response = this.FigureRepository.deleteFigureInfo(figureId);
        await response
            .then((figures) => {
                allFigures.value = figures
            })
    }

    async updateFigurerInfo(figureId: string, figure: Figure): Promise<void> {
        const response = this.FigureRepository.updateFigureInfo(figureId, figure);
        await response
            .then((figures) => {
                allFigures.value = figures
            })
    }

    exportFigureInfo(): Figure[] {
        return allFigures.value
    }
}