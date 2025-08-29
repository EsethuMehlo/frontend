import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Vehicle} from '../vehicle';
import {VehicleEdit} from '../vehicle-edit/vehicle-edit';
import {VehicleDisplay} from '../vehicle-display/vehicle-display';
import {CommonModule} from '@angular/common';


@Component({
  selector: 'app-vehicle-wrapper',
  imports: [VehicleEdit, VehicleDisplay, CommonModule],
  templateUrl: './vehicle-wrapper.html',
  styleUrl: './vehicle-wrapper.css',
  standalone: true
})
export class VehicleWrapper {

  @Input() vehicle: Vehicle = new Vehicle(0,"", "", "",0);
  @Output() removeItemEvent = new EventEmitter();

  editable: boolean = false;

  handleEditClick(): void {
    this.editable = true;
  }

  handleSaveEdition(vehicle: Vehicle): void {
    this.editable = false;
    this.vehicle = vehicle;
  }

}
