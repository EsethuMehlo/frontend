import {Component, ViewChild, Output, EventEmitter} from '@angular/core';
import {NgForm} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {Vehicle} from '../vehicle';

import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';

import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import  {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-vehicle-input',
  templateUrl: './vehicle-input.html',
  styleUrl: './vehicle-input.css',
  standalone: true,
  imports: [MatInputModule,MatFormFieldModule,FormsModule, MatDividerModule, MatIconModule, MatButtonModule]
})

export class VehicleInputComponent {

  vehicle: Vehicle = new Vehicle();

  constructor(private http: HttpClient) {
  }
  onSubmit(): void {
    // @ts-ignore
    this.http.get<Vehicle>("http://localhost:8080/vehicles")
      .subscribe(data => this.vehicle =data);

    }
  appendData(newVehicle: any): void {
    this.vehicle.push(newVehicle);
    }

    removeItem(vehicleId: number): void {
    this.http.delete("http://localhost:8080/vehicles/" + vehicleId)
      .subscribe(data => this.vehicle = this.vehicle.filter((vehicle: Vehicle) => vehicle.id !== vehicleId));
    }

  }
export class AppComponent{ }

