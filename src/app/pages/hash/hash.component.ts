import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-hash',
  standalone: true,
  templateUrl: './hash.component.html'
})
export class HashComponent {
  protected readonly input = signal('');
  protected readonly sha256 = signal('');
  protected readonly sha512 = signal('');

  protected readonly sha256Copied = signal(false);
  protected readonly sha512Copied = signal(false);

  constructor() {
    effect(async () => {
      const text = this.input();
      if (!text) {
        this.sha256.set('');
        this.sha512.set('');
        return;
      }

      try {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);

        // Compute SHA-256
        const hashBuffer256 = await crypto.subtle.digest('SHA-256', data);
        const hashArray256 = Array.from(new Uint8Array(hashBuffer256));
        const hashHex256 = hashArray256.map(b => b.toString(16).padStart(2, '0')).join('');
        this.sha256.set(hashHex256);

        // Compute SHA-512
        const hashBuffer512 = await crypto.subtle.digest('SHA-512', data);
        const hashArray512 = Array.from(new Uint8Array(hashBuffer512));
        const hashHex512 = hashArray512.map(b => b.toString(16).padStart(2, '0')).join('');
        this.sha512.set(hashHex512);
      } catch (err) {
        console.error('Hash generation failed:', err);
        this.sha256.set('Error computing hash');
        this.sha512.set('Error computing hash');
      }
    });
  }

  protected onInputChange(val: string): void {
    this.input.set(val);
  }

  protected copyToClipboard(text: string, isSha256: boolean): void {
    if (!text) return;
    navigator.clipboard.writeText(text);
    if (isSha256) {
      this.sha256Copied.set(true);
      setTimeout(() => this.sha256Copied.set(false), 1500);
    } else {
      this.sha512Copied.set(true);
      setTimeout(() => this.sha512Copied.set(false), 1500);
    }
  }
}
export default HashComponent;
