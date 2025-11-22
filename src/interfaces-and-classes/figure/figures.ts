export interface FigureInterface {
    id: string,
    name: string,
    perimeter: number,
    color: string,
    created: Date | null
}

export class Figure implements FigureInterface {
    created: Date | null;
    readonly id: string
    color: string;

    constructor(public name: string, public perimeter: number) {
        if (!name || perimeter < 1) {
            throw new Error('Некорректная инициализация фигуры');
          }
        this.created = null;
        this.id = String(Math.trunc(Math.random() * 10000000));
        this.color = ""
    }
}