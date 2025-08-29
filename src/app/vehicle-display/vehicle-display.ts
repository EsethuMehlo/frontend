import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { Vehicle } from '../vehicle';

@Component({
  selector: 'app-vehicle-display',
  imports: [MatButtonModule, MatCardModule],
  standalone:true,
  templateUrl: './vehicle-display.html',
  styleUrl: './vehicle-display.css'
})
export class VehicleDisplay {
  @Input() vehicle: Vehicle = new Vehicle(0," "," ","",0);
  @Output() removeItemEvent = new EventEmitter();
  @Output() editItemEvent = new EventEmitter();

}
