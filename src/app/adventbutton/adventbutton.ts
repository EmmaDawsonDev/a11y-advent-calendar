import { Component, input, Output, EventEmitter, output } from '@angular/core';

@Component({
  selector: 'app-adventbutton',
  imports: [],
  templateUrl: './adventbutton.html',
  styleUrl: './adventbutton.css',
})
export class Adventbutton {
  id = input.required<number>();
  buttonText = input.required<string>();
  selectDay = output<number>();

  onSelectDay() {
    this.selectDay.emit(this.id());
  }
}
