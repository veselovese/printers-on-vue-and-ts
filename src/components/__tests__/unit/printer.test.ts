import { PlasticCoil } from '@/interfaces-and-classes/coil/coils';
import { Figure } from '@/interfaces-and-classes/figure/figures';
import { Printer } from '@/interfaces-and-classes/printer/printers'
import { describe, expect, it } from 'vitest'

describe('testing printer class [start printing method]', () => {
  it('printer status while printing', () => {
    const printer = new Printer('test', 'test-001', 4);
    const figure = new Figure('test', 10);
    const coil = new PlasticCoil('test', 'test', 100);
    printer.putPlasticCoil(coil);
    printer.addFigureToQueue(figure);
    printer.start(() => { }, printer.id)
    expect(printer.currentFigure).toBe(figure)
  })

  it('printer error while printing without figure', () => {
    const printer = new Printer('test', 'test-001', 4);
    const coil = new PlasticCoil('test', 'test', 100);
    printer.putPlasticCoil(coil);
    expect(() => printer.start(() => { }, printer.id)).toThrow('Очередь печати пуста')
  })

  it('printer error while printing without coil', () => {
    const printer = new Printer('test', 'test-001', 4);
    const figure = new Figure('test', 10);
    printer.addFigureToQueue(figure);
    expect(() => printer.start(() => { }, printer.id)).toThrow('Нет установленной катушки с пластиком')
  })
})


describe('testing printer class [coils methods]', () => {
  it('putting coil to printer', () => {
    const printer = new Printer('test', 'test-001', 4);
    const coil = new PlasticCoil('test', 'test', 100);
    printer.putPlasticCoil(coil);
    expect(printer.plasticCoil).toBe(coil)
  })
  
  it('putting another coil to printer', () => {
    const printer = new Printer('test', 'test-001', 4);
    const coil1 = new PlasticCoil('test1', 'test1', 100);
    const coil2 = new PlasticCoil('test2', 'test1', 100);
    printer.putPlasticCoil(coil1);
    expect(() => printer.putPlasticCoil(coil2)).toThrow('Невозможно установить катушку в заряженный принтер');
  })

  it('remove coil from printer while printing', () => {
    const printer = new Printer('test', 'test-001', 4);
    const figure = new Figure('test', 10);
    const coil = new PlasticCoil('test', 'test', 100);
    printer.putPlasticCoil(coil);
    printer.addFigureToQueue(figure);
    printer.start(() => { }, printer.id)
    expect(() => printer.removePlasticCoil()).toThrow('Невозможно снять катушку, пока идет печать');
  })
})