export interface PlasticCoilInterface {
    id: string,
    material: string,
    color: string,
    length: number;

    reduceLength(length: number): void
}

export class PlasticCoil implements PlasticCoilInterface {
    readonly id: string;

    constructor(public readonly material: string, public readonly color: string, public length: number) { 
        if (length < 1) {
            throw new Error('Некорректная инициализация катушки');
          }
        this.id = String(Math.trunc(Math.random() * 10000000));
    }

    reduceLength(length: number): void {
        if (length < 1) {
            throw new Error('Некорректная уменьшаемая длина');
        }
        if (length > this.length) {
            throw new Error('Недостаточно пластика');
        }
        this.length -= length;
    }
}