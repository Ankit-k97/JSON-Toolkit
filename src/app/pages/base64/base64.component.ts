import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-base64',
  standalone: true,
  templateUrl: './base64.component.html'
})
export class Base64Component {
  protected readonly activeTab = signal<'to-base64' | 'to-image'>('to-base64');

  // Image to Base64 state
  protected readonly base64Output = signal('');
  protected readonly copied = signal(false);

  // Base64 to Image state
  protected readonly base64Input = signal('');
  protected readonly imagePreview = signal<string | null>(null);

  protected setTab(tab: 'to-base64' | 'to-image'): void {
    this.activeTab.set(tab);
  }

  protected handleFileSelect(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files[0]) {
      this.processFile(target.files[0]);
    }
  }

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
      this.processFile(event.dataTransfer.files[0]);
    }
  }

  protected handleBase64InputChange(val: string): void {
    this.base64Input.set(val);
    if (!val.trim()) {
      this.imagePreview.set(null);
      return;
    }
    const isDataUri = val.startsWith('data:image/');
    if (isDataUri) {
      this.imagePreview.set(val);
    } else {
      this.imagePreview.set(`data:image/png;base64,${val}`);
    }
  }

  protected copyOutput(): void {
    const text = this.base64Output();
    if (!text) return;
    navigator.clipboard.writeText(text);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  protected clearBase64Input(): void {
    this.base64Input.set('');
    this.imagePreview.set(null);
  }

  private processFile(file: File): void {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        this.base64Output.set(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  }
}
export default Base64Component;
