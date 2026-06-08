import { Component, input, signal } from '@angular/core';
import { JsonNodeComponent } from './json-node.component';

@Component({
  selector: 'app-json-tree-viewer',
  standalone: true,
  imports: [JsonNodeComponent],
  template: `
    <div class="flex flex-col h-full">
      <!-- Toolbar -->
      <div class="flex items-center justify-between mb-2 px-1">
        <span class="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Interactive Tree</span>
        <div class="flex gap-2">
          <button
            (click)="expandAll()"
            class="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors cursor-pointer"
            data-testid="btn-expand-all"
          >
            Expand All
          </button>
          <button
            (click)="collapseAll()"
            class="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors cursor-pointer"
            data-testid="btn-collapse-all"
          >
            Collapse All
          </button>
        </div>
      </div>
      <!-- Tree Container -->
      <div class="flex-1 overflow-auto bg-card border border-border rounded-md p-3">
        <app-json-node [value]="value()" [depth]="0" [forceExpand]="forceExpand()" />
      </div>
    </div>
  `
})
export class JsonTreeViewerComponent {
  value = input.required<any>();

  protected readonly forceExpand = signal<boolean | null>(null);

  protected expandAll(): void {
    this.forceExpand.set(true);
    setTimeout(() => this.forceExpand.set(null), 0);
  }

  protected collapseAll(): void {
    this.forceExpand.set(false);
    setTimeout(() => this.forceExpand.set(null), 0);
  }
}
export default JsonTreeViewerComponent;
