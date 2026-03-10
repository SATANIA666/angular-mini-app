import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuItem } from '../../models/menu-item.interface';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  // Статичный JSON с пунктами меню и их очками (убраны value)
  menuItems = signal<MenuItem[]>([
    { id: 1, label: 'HTML & CSS', points: 10, checked: false },
    { id: 2, label: 'JavaScript', points: 20, checked: false },
    { id: 3, label: 'TypeScript', points: 25, checked: false },
    { id: 4, label: 'Angular', points: 30, checked: false },
    { id: 5, label: 'React', points: 25, checked: false },
    { id: 6, label: 'Vue.js', points: 20, checked: false },
    { id: 7, label: 'Node.js', points: 25, checked: false },
    { id: 8, label: 'Python', points: 20, checked: false },
    { id: 9, label: 'Docker', points: 15, checked: false },
    { id: 10, label: 'Git', points: 10, checked: false }
  ]);

  // Количество выбранных элементов
  selectedCount = computed(() => {
    return this.menuItems().filter(item => item.checked).length;
  });

  // Общее количество очков
  totalPoints = computed(() => {
    return this.menuItems()
      .filter(item => item.checked)
      .reduce((total, item) => total + item.points, 0);
  });

  // Максимально возможное количество очков
  maxPossiblePoints = computed(() => {
    return this.menuItems().reduce((total, item) => total + item.points, 0);
  });

  // Процент от максимальных очков
  pointsPercentage = computed(() => {
    const total = this.totalPoints();
    const max = this.maxPossiblePoints();
    return max > 0 ? Math.round((total / max) * 100) : 0;
  });

  // Метод для обработки изменения состояния чекбокса
  onCheckboxChange(item: MenuItem) {
    this.menuItems.update(items => 
      items.map(i => i.id === item.id ? { ...i, checked: !i.checked } : i)
    );
  }

  // Метод для выбора всех элементов
  selectAll() {
    this.menuItems.update(items => 
      items.map(i => ({ ...i, checked: true }))
    );
  }

  // Метод для снятия всех выделений
  deselectAll() {
    this.menuItems.update(items => 
      items.map(i => ({ ...i, checked: false }))
    );
  }
}