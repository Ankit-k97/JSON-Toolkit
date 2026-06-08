import { Component, signal, computed } from '@angular/core';
import { JsonTreeViewerComponent } from './json-tree-viewer/json-tree-viewer.component';

@Component({
  selector: 'app-json-formatter',
  standalone: true,
  imports: [JsonTreeViewerComponent],
  templateUrl: './json-formatter.component.html'
})
export class JsonFormatterComponent {
  protected readonly input = signal('');
  protected readonly viewMode = signal<'tree' | 'raw'>('tree');
  protected readonly copied = signal(false);

  protected readonly parsedResult = computed(() => {
    const text = this.input().trim();
    if (!text) return { parsed: null, error: null };
    try {
      return { parsed: JSON.parse(text), error: null };
    } catch (e) {
      return { parsed: null, error: (e as Error).message };
    }
  });

  protected readonly parsed = computed(() => this.parsedResult().parsed);
  protected readonly error = computed(() => this.parsedResult().error);

  protected readonly highlightedOutput = computed(() => {
    const p = this.parsed();
    if (p === null) return null;
    const formatted = JSON.stringify(p, null, 4);
    return this.highlightJson(formatted);
  });

  protected handleFormat(): void {
    const text = this.input().trim();
    if (!text) return;
    try {
      const p = JSON.parse(text);
      this.input.set(JSON.stringify(p, null, 4));
    } catch (e) {
      // Keep input as is, error signal will show it
    }
  }

  protected handleMinify(): void {
    const text = this.input().trim();
    if (!text) return;
    try {
      const p = JSON.parse(text);
      this.input.set(JSON.stringify(p));
    } catch (e) {
      // Keep input as is
    }
  }

  protected handleClear(): void {
    this.input.set('');
  }

  protected handleCopy(): void {
    const p = this.parsed();
    const text = p !== null ? JSON.stringify(p, null, 4) : this.input();
    navigator.clipboard.writeText(text);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  protected setViewMode(mode: 'tree' | 'raw'): void {
    this.viewMode.set(mode);
  }

  protected onInputChange(val: string): void {
    this.input.set(val);
  }

  private highlightJson(jsonStr: string): string {
    const escaped = jsonStr
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = 'text-blue-400';
        if (/^"/.test(match)) {
          cls = /:$/.test(match) ? 'text-indigo-400' : 'text-emerald-400';
        } else if (/true|false/.test(match)) {
          cls = 'text-purple-400';
        } else if (/null/.test(match)) {
          cls = 'text-slate-400';
        }
        return `<span class="${cls}">${match}</span>`;
      }
    );
  }
}
export default JsonFormatterComponent;
