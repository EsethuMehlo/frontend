import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Vehicle} from './vehicle';
import {HttpClient} from '@angular/common/http';
import {VehicleInputComponent} from './vehicle-input/vehicle-input';
import {VehicleDisplay} from './vehicle-display/vehicle-display';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VehicleInputComponent, VehicleDisplay],
  templateUrl: './app.html',
  styleUrls: ['./app.component.css']
})
export class App {
  vehicles : Vehicle[]=[];
  protected readonly title = signal('frontend');

  constructor(private http: HttpClient) {
  }

  ngOnInit() {
    this.http.get<Vehicle[]>(
      "http://localhost:8080/vehicles"
    ).subscribe(data => this.vehicles = data)
  }

  appendData(newVehicle: any) {
    this.vehicles.push(newVehicle);
  }
}
