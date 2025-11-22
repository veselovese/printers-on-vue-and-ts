import PrintersList from '@/components/PrintersList.vue'
import { PlasticCoil } from '@/interfaces-and-classes/coil/coils'
import { Figure } from '@/interfaces-and-classes/figure/figures'
import { Printer } from '@/interfaces-and-classes/printer/printers'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'


describe('testing main page', () => {
    it('displaying printers', async () => {
        const wrapper = mount(PrintersList, {
            props: {
                allPrinters: [new Printer('test', 'test-001', 4), new Printer('test', 'test-002', 5)],
                occupiedCoils: [new PlasticCoil('TEST', 'test', 100)],
                coilColor: new PlasticCoil('TEST2', 'test2', 100)
            }
        })

        await wrapper.vm.$nextTick();

        const printerItems = wrapper.findAll('p.artical')
        expect(printerItems[0].text()).toContain('test-001')
        expect(printerItems[1].text()).toContain('test-002')
    })

    it('displaying printers queues', async () => {
        const printer1 = new Printer('test', 'test-001', 4);
        const figure = new Figure('test-figure', 10);
        printer1.addFigureToQueue(figure)
        const wrapper = mount(PrintersList, {
            props: {
                allPrinters: [printer1, new Printer('test', 'test-002', 5)],
                occupiedCoils: [new PlasticCoil('TEST', 'test', 100)],
                coilColor: new PlasticCoil('TEST2', 'test2', 100)
            }
        })

        await wrapper.vm.$nextTick();

        expect(wrapper.find('p.in-queue').text()).toContain('test-figure')
    })

    it('displaying printers progress [60%]', async () => {
        const printer = new Printer('test', 'test-001', 5);
        printer.progress = 60;

        const wrapper = mount(PrintersList, {
            props: {
                allPrinters: [printer],
                occupiedCoils: [new PlasticCoil('TEST', 'test', 100)],
                coilColor: new PlasticCoil('TEST2', 'test2', 100)
            }
        })

        await wrapper.vm.$nextTick();

        expect(wrapper.vm.allPrinters).toEqual([printer])
        const progressElement = wrapper.find('button.progress')
        expect(progressElement.exists()).toBe(true)
        expect(progressElement.text()).toBe('60%')
    })

    it('displaying printers progress [0%]', async () => {
        const printer = new Printer('test', 'test-001', 5);

        const wrapper = mount(PrintersList, {
            props: {
                allPrinters: [printer],
                occupiedCoils: [new PlasticCoil('TEST', 'test', 100)],
                coilColor: new PlasticCoil('TEST2', 'test2', 100)
            }
        })

        await wrapper.vm.$nextTick();

        expect(wrapper.vm.allPrinters).toEqual([printer])
        const progressElement = wrapper.find('button.progress')
        expect(progressElement.exists()).toBe(false)
    })

    it('displaying errors [has error]', async() => {
        const printer = new Printer('test', 'test-001', 5);
        printer.error = 'Недостаточно пластика';

        const wrapper = mount(PrintersList, {
            props: {
                allPrinters: [printer],
                occupiedCoils: [new PlasticCoil('TEST', 'test', 100)],
                coilColor: new PlasticCoil('TEST2', 'test2', 100)
            }
        })

        await wrapper.vm.$nextTick();

        expect(wrapper.vm.allPrinters).toEqual([printer])
        
        const progressElement = wrapper.find('span.error')
        expect(progressElement.exists()).toBe(true)
        expect(progressElement.text()).toBe('Недостаточно пластика')
    })

    it('displaying errors [no error]', async() => {
        const printer = new Printer('test', 'test-001', 5);

        const wrapper = mount(PrintersList, {
            props: {
                allPrinters: [printer],
                occupiedCoils: [new PlasticCoil('TEST', 'test', 100)],
                coilColor: new PlasticCoil('TEST2', 'test2', 100)
            }
        })

        await wrapper.vm.$nextTick();

        expect(wrapper.vm.allPrinters).toEqual([printer])
        
        const progressElement = wrapper.find('span.error')
        expect(progressElement.exists()).toBe(false)
    })
})