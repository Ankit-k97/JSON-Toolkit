import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-image-compressor',
  standalone: true,
  templateUrl: './image-compressor.component.html'
})
export class ImageCompressorComponent {
  protected readonly file = signal<File | null>(null);
  protected readonly previewUrl = signal<string | null>(null);
  protected readonly quality = signal<number>(80);
  protected readonly compressedDataUrl = signal<string | null>(null);
  protected readonly isCompressing = signal(false);

  protected readonly originalSize = signal<number>(0);
  protected readonly compressedSize = signal<number>(0);

  protected readonly percentSaved = computed(() => {
    const orig = this.originalSize();
    const comp = this.compressedSize();
    if (!orig || !comp) return '0.0';
    return Math.max(0, ((orig - comp) / orig) * 100).toFixed(1);
  });

  constructor() {
    // Reactively compress when quality changes and there is a preview URL
    effect(() => {
      const q = this.quality();
      const url = this.previewUrl();
      if (url) {
        this.compressImage(url, q);
      }
    });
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

  protected handleQualityChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.quality.set(Number(value));
  }

  protected downloadCompressed(): void {
    const dataUrl = this.compressedDataUrl();
    if (!dataUrl) return;

    const f = this.file();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `compressed-${f?.name || 'image.jpg'}`;
    a.click();
  }

  protected clear(): void {
    const url = this.previewUrl();
    if (url) {
      URL.revokeObjectURL(url);
    }
    this.file.set(null);
    this.previewUrl.set(null);
    this.compressedDataUrl.set(null);
    this.originalSize.set(0);
    this.compressedSize.set(0);
  }

  protected formatSize(bytes: number): string {
    if (bytes === 0) return '0 KB';
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  private processFile(selectedFile: File): void {
    if (!selectedFile.type.startsWith('image/')) return;
    this.file.set(selectedFile);
    this.originalSize.set(selectedFile.size);

    const url = URL.createObjectURL(selectedFile);
    this.previewUrl.set(url);
  }

  private compressImage(url: string, q: number): void {
    this.isCompressing.set(true);
    const img = new Image();
    img.src = url;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        // Canvas returns a base64 encoded JPG at quality q/100
        const dataUrl = canvas.toDataURL('image/jpeg', q / 100);
        this.compressedDataUrl.set(dataUrl);

        // Estimate size from base64 (length * 0.75 - padding)
        const sizeInBytes = Math.round((dataUrl.length * 3) / 4);
        this.compressedSize.set(sizeInBytes);
      }
      this.isCompressing.set(false);
    };
  }
}
export default ImageCompressorComponent;
