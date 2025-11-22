import { ref } from "vue";
import type { PlasticCoil } from "./coils";

const allCoils = ref<PlasticCoil[]>([]);

interface CoilRepositoryInterface {
    getAllCoilsInfo(): Promise<PlasticCoil[]>
    setCoilInfo(coil: PlasticCoil): Promise<PlasticCoil[]>
    deleteCoilInfo(coilId: string): Promise<PlasticCoil[]>
}

export class CoilRepository implements CoilRepositoryInterface {
    async getAllCoilsInfo(): Promise<PlasticCoil[]> {
        const response = await fetch('http://localhost:3000/coils', {
            method: 'GET'
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async setCoilInfo(coil: PlasticCoil): Promise<PlasticCoil[]> {
        const response = await fetch('http://localhost:3000/coils', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify({ id: coil.id, material: coil.material, color: coil.color, length: coil.length })
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async deleteCoilInfo(coilId: string): Promise<PlasticCoil[]> {
        const response = await fetch(`http://localhost:3000/coils/${coilId}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw Error(response.statusText);
        }
        return await response.json();
    }

    async updateCoilInfo(coilId: string, coil: PlasticCoil): Promise<PlasticCoil[]> {
            const response = await fetch(`http://localhost:3000/coils/${coilId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ material: coil.material, length: coil.length, color: coil.color })
    
            });
            if (!response.ok) {
                throw Error(response.statusText);
            }
            return await response.json();
        }
}

interface CoilServiceInterface {
    getAllCoilsInfo(): void;
    setCoilInfo(coil: PlasticCoil): void;
    deleteCoilInfo(coilId: string): void;
}

export class CoilService implements CoilServiceInterface {
    constructor(public CoilRepository: CoilRepository) { };

    async getAllCoilsInfo(): Promise<void> {
        const response = this.CoilRepository.getAllCoilsInfo();
        await response
            .then((Coils) => {
                allCoils.value = Coils
            })
    }

    async setCoilInfo(coil: PlasticCoil): Promise<void> {
        const response = this.CoilRepository.setCoilInfo(coil);
        await response
            .then((coils) => {
                allCoils.value = coils
            })
    }

    async deleteCoilInfo(coilId: string): Promise<void> {
        const response = this.CoilRepository.deleteCoilInfo(coilId);
        await response
            .then((coils) => {
                allCoils.value = coils
            })
    }

    async updateCoilInfo(coilId: string, coil: PlasticCoil): Promise<void> {
            const response = this.CoilRepository.updateCoilInfo(coilId, coil);
            await response
                .then((coils) => {
                    allCoils.value = coils
                })
        }

    exportCoilsInfo(): PlasticCoil[] {
        return allCoils.value
    }
}