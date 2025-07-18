// search-bar.ts
import {
  Component,
  Input,
  Output,
  EventEmitter,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';

@Component({
  selector: 'app-search-bar',
  standalone: false,
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBar implements AfterViewInit {
  /** Customizable placeholder text */
  @Input() placeholder = 'Search...';
  /** Width of the search container (e.g. "400px" or "100%") */
  @Input() maxWidth = '400px';

  /** Emits when the user clicks the button or presses Enter */
  @Output() search = new EventEmitter<string>();
  /** Emits on every keystroke */
  @Output() inputChange = new EventEmitter<string>();

  @ViewChild('searchInput', { static: true })
  private searchInput!: ElementRef<HTMLInputElement>;

  ngAfterViewInit(): void {
    // capture Enter key
    this.searchInput.nativeElement.addEventListener(
      'keypress',
      (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
          this.onSearch();
        }
      }
    );
  }

  /** Button click / Enter key */
  onSearch(): void {
    const val = this.searchInput.nativeElement.value.trim();
    if (val) {
      this.search.emit(val);
    }
  }

  /** Input event binding */
  onInput(value: string): void {
    this.inputChange.emit(value);
  }

  // Public API methods for external control
  getValue(): string {
    return this.searchInput.nativeElement.value;
  }

  setValue(value: string): void {
    this.searchInput.nativeElement.value = value;
  }

  clear(): void {
    this.setValue('');
  }

  focus(): void {
    this.searchInput.nativeElement.focus();
  }
}
