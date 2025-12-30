import { Component, input, viewChild, ElementRef, effect, output } from '@angular/core';
import { Article } from '../app.model';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  article = input.required<Article | null>();
  closeDialog = output<void>();

  dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  onCloseDialog() {
    this.closeDialog.emit();
  }

  constructor() {
    effect(() => {
      const dialogEl = this.dialog()?.nativeElement;
      if (dialogEl) {
        dialogEl.showModal();
      }
    });
  }
}
