import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `

  `,
  styles: [``]
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<string>();
  query = '';

  onSearch() {
    this.search.emit(this.query.trim().toLowerCase());
  }
}
