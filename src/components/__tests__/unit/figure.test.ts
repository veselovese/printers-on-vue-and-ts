import { Figure } from '@/interfaces-and-classes/figure/figures'
import { describe, expect, it } from 'vitest'

describe('testing figure class', () => {
    it('creating new figure [created field]', () => {
        const figure = new Figure('test', 10);
        expect(figure).toHaveProperty('created');
    })

    it('creating new figure [color field]', () => {
        const figure = new Figure('test', 10);
        expect(figure).toHaveProperty('color');
    })

    it('creating new figure [id field]', () => {
        const figure = new Figure('test', 10);
        expect(figure).toHaveProperty('id');
    })

    it('creating new figure with perimeter < 1', () => {
        expect(() => new Figure('test', -10)).toThrow('Некорректная инициализация фигуры');
    })
})