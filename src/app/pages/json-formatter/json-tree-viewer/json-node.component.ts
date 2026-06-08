import { Component, input, signal, computed, linkedSignal } from '@angular/core';

@Component({
  selector: 'app-json-node',
  standalone: true,
  imports: [JsonNodeComponent],
  template: `
    <div [style.margin-left.px]="depth() === 0 ? 0 : 16">
      <div
        (click)="isCollapsible() ? toggle() : null"
        [class.cursor-pointer]="isCollapsible()"
        [class.hover:bg-white\/5]="isCollapsible()"
        class="flex items-start gap-1 group min-h-[22px] rounded px-1 py-0.5"
      >
        <!-- Toggle icon -->
        <span class="w-4 shrink-0 mt-0.5 flex items-center justify-center">
          @if (isCollapsible()) {
            @if (isOpen()) {
              <!-- Chevron Down -->
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 text-muted-foreground/60"><path d="m6 9 6 6 6-6"/></svg>
            } @else {
              <!-- Chevron Right -->
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 text-muted-foreground/60"><path d="m9 18 6-6-6-6"/></svg>
            }
          }
        </span>

        <!-- Key -->
        @if (keyName() !== undefined) {
          <span class="font-mono text-sm text-indigo-400 shrink-0">
            @if (parentIsArray()) {
              <span class="text-muted-foreground/50">{{ keyName() }}</span>
            } @else {
              <span>"{{ keyName() }}"</span>
            }
            <span class="text-muted-foreground mx-1">:</span>
          </span>
        }

        <!-- Bracket open or value -->
        @if (isCollapsible()) {
          <span class="font-mono text-sm text-muted-foreground/80 shrink-0">{{ bracketOpen() }}</span>
          @if (!isOpen()) {
            <span class="font-mono text-sm text-muted-foreground/50 px-1 italic">
              {{ previewText() }}
            </span>
            <span class="font-mono text-sm text-muted-foreground/80 shrink-0">{{ bracketClose() }}</span>
          }
        } @else {
          <!-- Primitive Value Chip -->
          @if (value() === null) {
            <span class="text-slate-400 font-mono text-sm">null</span>
          } @else if (isBoolean()) {
            <span class="text-purple-400 font-mono text-sm">{{ value() }}</span>
          } @else if (isNumber()) {
            <span class="text-blue-400 font-mono text-sm">{{ value() }}</span>
          } @else if (isString()) {
            <span class="text-emerald-400 font-mono text-sm">"{{ value() }}"</span>
          }
        }
      </div>

      <!-- Children recursive render -->
      @if (isCollapsible() && isOpen() && entries().length > 0) {
        <div class="border-l border-white/10 ml-[10px]">
          @for (entry of entries(); track entry[0]) {
            <app-json-node
              [value]="entry[1]"
              [keyName]="entry[0]"
              [depth]="depth() + 1"
              [forceExpand]="forceExpand()"
              [parentIsArray]="isArray()"
            />
          }
        </div>
      }

      <!-- Closing bracket -->
      @if (isCollapsible() && isOpen()) {
        <div [style.padding-left.px]="20" class="font-mono text-sm text-muted-foreground/80">
          @if (entries().length === 0) {
            <span class="ml-1">{{ bracketClose() }}</span>
          } @else {
            {{ bracketClose() }}
          }
        </div>
      }
    </div>
  `
})
export class JsonNodeComponent {
  value = input.required<any>();
  keyName = input<string | undefined>(undefined);
  depth = input<number>(0);
  forceExpand = input<boolean | null>(null);
  parentIsArray = input<boolean>(false);

  // Use linkedSignal to auto-update/reset the expanded state when depth changes
  expanded = linkedSignal({
    source: () => this.depth(),
    computation: (depth) => depth < 2
  });

  isOpen = computed(() => {
    const fe = this.forceExpand();
    return fe !== null ? fe : this.expanded();
  });

  isObject = computed(() => {
    const val = this.value();
    return val !== null && typeof val === 'object' && !Array.isArray(val);
  });

  isArray = computed(() => Array.isArray(this.value()));

  isCollapsible = computed(() => this.isObject() || this.isArray());

  isBoolean = computed(() => typeof this.value() === 'boolean');
  isNumber = computed(() => typeof this.value() === 'number');
  isString = computed(() => typeof this.value() === 'string');

  bracketOpen = computed(() => this.isArray() ? '[' : '{');
  bracketClose = computed(() => this.isArray() ? ']' : '}');

  previewText = computed(() => {
    const val = this.value();
    if (Array.isArray(val)) {
      return val.length === 0 ? '[]' : `[${val.length} item${val.length !== 1 ? 's' : ''}]`;
    }
    if (val !== null && typeof val === 'object') {
      const keys = Object.keys(val);
      return keys.length === 0 ? '{}' : `{${keys.length} key${keys.length !== 1 ? 's' : ''}}`;
    }
    return '';
  });

  entries = computed<[string, any][]>(() => {
    const val = this.value();
    if (this.isArray()) {
      return val.map((v: any, i: number) => [String(i), v]);
    }
    if (this.isObject()) {
      return Object.entries(val);
    }
    return [];
  });

  toggle(): void {
    if (this.forceExpand() === null) {
      this.expanded.update(e => !e);
    }
  }
}
export default JsonNodeComponent;
