import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-text',
  standalone: true,
  templateUrl: './text.component.html'
})
export class TextComponent {
  protected readonly text = signal('');

  protected readonly words = computed(() => {
    const val = this.text().trim();
    return val ? val.split(/\s+/).length : 0;
  });

  protected readonly chars = computed(() => this.text().length);

  protected readonly charsNoSpaces = computed(() => {
    return this.text().replace(/\s/g, '').length;
  });

  protected readonly lines = computed(() => {
    const val = this.text();
    return val ? val.split('\n').length : 0;
  });

  protected readonly paragraphs = computed(() => {
    const val = this.text().trim();
    return val ? this.text().split(/\n\s*\n/).length : 0;
  });

  protected handleInputChange(val: string): void {
    this.text.set(val);
  }

  protected handleUpper(): void {
    this.text.set(this.text().toUpperCase());
  }

  protected handleLower(): void {
    this.text.set(this.text().toLowerCase());
  }

  protected handleTitle(): void {
    const val = this.text().replace(/\w\S*/g, (txt) => {
      return txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase();
    });
    this.text.set(val);
  }

  protected handleSentence(): void {
    const val = this.text().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, (c) => {
      return c.toUpperCase();
    });
    this.text.set(val);
  }

  protected handleReverse(): void {
    this.text.set(this.text().split('').reverse().join(''));
  }

  protected handleRemoveSpaces(): void {
    this.text.set(this.text().replace(/\s+/g, ' ').trim());
  }

  protected handleClear(): void {
    this.text.set('');
  }
}
export default TextComponent;
