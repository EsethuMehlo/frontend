import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {HttpClientModule} from '@angular/common/http';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {VehicleDisplay} from './vehicle-display/vehicle-display';
import {VehicleInputComponent} from './vehicle-input/vehicle-input';
import {AppComponent} from './app.component';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    VehicleInputComponent,
    VehicleDisplay
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
