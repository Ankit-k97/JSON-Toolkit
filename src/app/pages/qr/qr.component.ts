import { Component, signal, effect } from '@angular/core';
import * as QRCode from 'qrcode';

@Component({
  selector: 'app-qr',
  standalone: true,
  templateUrl: './qr.component.html'
})
export class QrComponent {
  protected readonly input = signal('');
  protected readonly qrUrl = signal<string | null>(null);

  constructor() {
    effect(async () => {
      const text = this.input().trim();
      if (!text) {
        this.qrUrl.set(null);
        return;
      }

      try {
        const url = await QRCode.toDataURL(text, {
          width: 300,
          margin: 2,
          color: {
            dark: '#1e1e24',
            light: '#f1f5f9'
          }
        });
        this.qrUrl.set(url);
      } catch (err) {
        console.error('QR Code generation failed', err);
        this.qrUrl.set(null);
      }
    });
  }

  protected onInputChange(val: string): void {
    this.input.set(val);
  }

  protected downloadQr(): void {
    const url = this.qrUrl();
    if (!url) return;

    const a = document.createElement('a');
    a.href = url;
    a.download = `qrcode-${Date.now()}.png`;
    a.click();
  }
}
export default QrComponent;
