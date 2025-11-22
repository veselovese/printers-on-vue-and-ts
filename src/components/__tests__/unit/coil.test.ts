import { PlasticCoil } from '@/interfaces-and-classes/coil/coils'
import { describe, expect, it } from 'vitest'

describe('testing coil class', () => {
    it('creating new coil with length < 1', () => {
        expect(() => new PlasticCoil('test', 'test', -10)).toThrow('Некорректная инициализация катушки')
    })

    it('reducing coil length [ok]', () => {
        const coil = new PlasticCoil('test', 'test', 100);
        coil.reduceLength(10)
        expect(coil.length).toBe(90);
    })

    it('reducing coil length [reduce length < 1]', () => {
        const coil = new PlasticCoil('test', 'test', 100);
        expect(() => coil.reduceLength(-10)).toThrow('Некорректная уменьшаемая длина');
    })

    it('reducing coil length [reduce length > coil.length]', () => {
        const coil = new PlasticCoil('test', 'test', 100);
        expect(() => coil.reduceLength(101)).toThrow('Недостаточно пластика');
    })
})