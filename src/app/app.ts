import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Adventbutton } from './adventbutton/adventbutton';
import { Header } from './header/header';
import dailyArticle from '../data/dailyArticle.json' assert { type: 'json' };
import { Modal } from './modal/modal';
import { Article } from './app.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Adventbutton, Header, Modal],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('a11y-advent-calendar');
  dailyArticle: Article[] = dailyArticle;
  selectedDay = signal<number | null>(null);
  isModalOpen = signal(false);

  get article() {
    const article = this.dailyArticle.find((day) => day.id === this.selectedDay());
    return article?.title ? article : null;
  }

  onSelectDay(dayId: number) {
    this.selectedDay.set(dayId);
    console.log(`Day ${dayId} selected`);
    this.isModalOpen.set(true);
    console.log(this.isModalOpen());
  }

  onCloseDialog() {
    this.isModalOpen.set(false);
    console.log('Modal closed');
  }
}
