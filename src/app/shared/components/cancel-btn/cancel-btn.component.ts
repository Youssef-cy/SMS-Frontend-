import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '../../i18n/translate.pipe';

@Component({
  selector: 'app-cancel-btn',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <button
      [type]="type()"
      class="cancel-btn"
      [disabled]="disabled()"
      (click)="clicked.emit()"
    >
      <ng-content>{{ labelKey() | translate }}</ng-content>
    </button>
  `,
  styles: `
    .cancel-btn {
      border: 1px solid var(--color-primary-accent);
      color: var(--color-primary-accent);
      background: var(--color-surface);
      border-radius: var(--radius-md);
      padding: 12px 24px;
      font-family: inherit;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.2s ease, background-color 0.2s ease;

      &:hover:not(:disabled) {
        background: var(--color-surface-stripe);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
  `,
})
export class CancelBtnComponent {
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly labelKey = input('common.cancel');
  readonly clicked = output<void>();
}
