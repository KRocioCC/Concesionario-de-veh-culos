import { Injectable } from '@nestjs/common';
import { identity } from 'rxjs';

@Injectable()
export class CarsService {

    private cars = [
        {
            id: 1,
            brand: "Toyota",
            model: "Corolla",
            price: 20000
        },
        {
            id: 2,
            brand: "Honda",
            model: "Civic",
            price: 22000    
        },
        {
            id: 3,
            brand: "Ford",
            model: "Focus",
            price: 21000
        }
    ];
    public findAll() {
        return this.cars;
    }

    findOneById(id: number) {
        const car = this.cars.find(car => car.id === id);
        return car;
    }


}
