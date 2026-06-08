import { Component, signal, computed } from '@angular/core';
import { JsonTreeViewerComponent } from '../json-formatter/json-tree-viewer/json-tree-viewer.component';

@Component({
  selector: 'app-gzip',
  standalone: true,
  imports: [JsonTreeViewerComponent],
  templateUrl: './gzip.component.html'
})
export class GzipComponent {
  protected readonly activeTab = signal<'compress' | 'decompress'>('compress');

  // Compress state
  protected readonly compressInput = signal('');
  protected readonly compressOutput = signal('');
  protected readonly compressError = signal<string | null>(null);
  protected readonly compressCopied = signal(false);

  // Decompress state
  protected readonly decompressInput = signal('');
  protected readonly decompressOutput = signal('');
  protected readonly decompressError = signal<string | null>(null);
  protected readonly decompressCopied = signal(false);
  protected readonly showJsonView = signal(false);

  protected readonly isJsonOutput = computed(() => {
    const text = this.decompressOutput().trim();
    if (!text) return false;
    try {
      JSON.parse(text);
      return true;
    } catch {
      return false;
    }
  });

  protected readonly parsedJsonOutput = computed(() => {
    const text = this.decompressOutput().trim();
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  });

  protected setTab(tab: 'compress' | 'decompress'): void {
    this.activeTab.set(tab);
  }

  protected toggleJsonView(): void {
    this.showJsonView.update(v => !v);
  }

  protected async handleCompress(): Promise<void> {
    const input = this.compressInput();
    if (!input) return;
    try {
      this.compressError.set(null);
      const stream = new Blob([input], { type: 'text/plain' }).stream();
      const compressedStream = stream.pipeThrough(new CompressionStream('gzip'));
      const response = new Response(compressedStream);
      const blob = await response.blob();
      const buffer = await blob.arrayBuffer();
      this.compressOutput.set(this.arrayBufferToBase64(buffer));
    } catch (err) {
      this.compressError.set(err instanceof Error ? err.message : 'Compression failed');
    }
  }

  protected async handleDecompress(): Promise<void> {
    const input = this.decompressInput().trim();
    if (!input) return;
    try {
      this.decompressError.set(null);
      this.showJsonView.set(false);
      const buffer = this.base64ToArrayBuffer(input);
      const stream = new Blob([buffer]).stream();
      const decompressedStream = stream.pipeThrough(new DecompressionStream('gzip'));
      const response = new Response(decompressedStream);
      const blob = await response.blob();
      const text = await blob.text();
      this.decompressOutput.set(text);
    } catch (err) {
      this.decompressError.set(
        err instanceof Error ? err.message : 'Decompression failed. Invalid Base64 or not Gzip format.'
      );
    }
  }

  protected handleCompressInputChange(val: string): void {
    this.compressInput.set(val);
    this.compressOutput.set('');
    this.compressError.set(null);
  }

  protected handleDecompressInputChange(val: string): void {
    this.decompressInput.set(val);
    this.decompressOutput.set('');
    this.decompressError.set(null);
    this.showJsonView.set(false);
  }

  protected copyToClipboard(text: string, isCompress: boolean): void {
    if (!text) return;
    navigator.clipboard.writeText(text);
    if (isCompress) {
      this.compressCopied.set(true);
      setTimeout(() => this.compressCopied.set(false), 1500);
    } else {
      this.decompressCopied.set(true);
      setTimeout(() => this.decompressCopied.set(false), 1500);
    }
  }

  // Helper function to encode base64
  private arrayBufferToBase64(buffer: ArrayBuffer): string {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  // Helper function to decode base64
  private base64ToArrayBuffer(base64: string): ArrayBuffer {
    const binary_string = atob(base64);
    const len = binary_string.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary_string.charCodeAt(i);
    }
    return bytes.buffer;
  }
}
export default GzipComponent;
