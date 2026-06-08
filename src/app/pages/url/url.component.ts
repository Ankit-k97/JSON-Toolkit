import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-url',
  standalone: true,
  templateUrl: './url.component.html'
})
export class UrlComponent {
  protected readonly plain = signal('');
  protected readonly encoded = signal('');

  protected handlePlainChange(val: string): void {
    this.plain.set(val);
    try {
      this.encoded.set(encodeURIComponent(val));
    } catch {
      this.encoded.set('Error encoding');
    }
  }

  protected handleEncodedChange(val: string): void {
    this.encoded.set(val);
    try {
      this.plain.set(decodeURIComponent(val));
    } catch {
      this.plain.set('Error decoding');
    }
  }
}
export default UrlComponent;
