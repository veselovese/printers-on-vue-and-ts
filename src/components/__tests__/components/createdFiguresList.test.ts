import CreatedFiguresList from '@/components/CreatedFiguresList.vue'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import FiguresPage from '@/components/FiguresPage.vue'

describe('testing created figures list', () => {
    it('mounting component with figure', async () => {
        const wrapper = mount(CreatedFiguresList, {
            props: {
                createdFigures: [
                    {
                        created: null,
                        color: '',
                        id: '1',
                        name: 'test',
                        perimeter: 10
                    }
                ],
                createdSort: false
            }
        })

        await wrapper.vm.$nextTick();

        expect(wrapper.text()).toContain('test')
    })

    it('mounting component without figure', async () => {
        const wrapper = mount(CreatedFiguresList, {
            props: {
                createdFigures: [],
                createdSort: false
            }
        })

        await wrapper.vm.$nextTick();

        expect(wrapper.text()).toContain('Созданных фигур нет')
    })

    it('testing sort function', async () => {
        const parentWrapper = mount(FiguresPage, {});
        const wrapper = parentWrapper.findComponent({ name: 'CreatedFiguresList' })
        await wrapper.vm.$emit('sort', [{
            created: null,
            color: '',
            id: '1',
            name: 'Btest',
            perimeter: 10
        },
        {
            created: null,
            color: '',
            id: '2',
            name: 'Atest',
            perimeter: 10
        }
        ])

        await wrapper.vm.$nextTick();

        const sortItems = wrapper.findAll('p.main-title');
        expect(sortItems[0].text()).toContain('Atest');
        expect(sortItems[1].text()).toContain('Btest');
    })

    it('mounting component with figure [check displaying data]', async () => {
        const wrapper = mount(CreatedFiguresList, {
            props: {
                createdFigures: [
                    {
                        created: null,
                        color: '',
                        id: '1',
                        name: 'test',
                        perimeter: 10
                    }
                ],
                createdSort: false
            }
        })

        await wrapper.vm.$nextTick();

        const name = wrapper.find('p.main-title');
        const perimeter = wrapper.find('span.perimeter');
        const created = wrapper.find('span.created');
        expect(name.text()).toContain('test')
        expect(perimeter.text()).toContain('10')
        expect(created.text()).toContain('-')
    })

    it('testing delete function', async () => {
        const parentWrapper = mount(FiguresPage, {});
        const wrapper = parentWrapper.findComponent({ name: 'CreatedFiguresList' })
        await wrapper.vm.$emit('delete', '1', [{
            created: null,
            color: '',
            id: '1',
            name: 'Btest',
            perimeter: 10
        },
        {
            created: null,
            color: '',
            id: '2',
            name: 'Atest',
            perimeter: 10
        }
        ])

        await wrapper.vm.$nextTick();

        expect(wrapper.html()).toContain('Atest');
    })
})

