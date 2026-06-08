import { Component, signal, computed } from '@angular/core';

type DiffType = 'equal' | 'added' | 'removed';

interface DiffLine {
  type: DiffType;
  leftLine: string | null;
  rightLine: string | null;
  leftNum: number | null;
  rightNum: number | null;
}

const SAMPLE_LEFT = `function greet(name) {
  console.log("Hello, " + name);
  return true;
}

const users = ["Alice", "Bob"];
users.forEach(greet);`;

const SAMPLE_RIGHT = `function greet(name, greeting = "Hello") {
  console.log(greeting + ", " + name + "!");
  return name.length > 0;
}

const users = ["Alice", "Bob", "Charlie"];
users.forEach(u => greet(u));`;

@Component({
  selector: 'app-diff',
  standalone: true,
  templateUrl: './diff.component.html'
})
export class DiffComponent {
  protected readonly leftText = signal('');
  protected readonly rightText = signal('');
  protected readonly viewMode = signal<'split' | 'unified'>('split');
  protected readonly copied = signal(false);

  protected readonly diff = computed<DiffLine[]>(() => {
    const left = this.leftText();
    const right = this.rightText();
    if (!left && !right) return [];
    return this.computeDiff(left, right);
  });

  protected readonly stats = computed(() => {
    const lines = this.diff();
    const added = lines.filter((d) => d.type === 'added').length;
    const removed = lines.filter((d) => d.type === 'removed').length;
    const equal = lines.filter((d) => d.type === 'equal').length;
    return { added, removed, equal };
  });

  protected readonly hasDiff = computed(() => this.diff().length > 0);

  protected loadSample(): void {
    this.leftText.set(SAMPLE_LEFT);
    this.rightText.set(SAMPLE_RIGHT);
  }

  protected clear(): void {
    this.leftText.set('');
    this.rightText.set('');
  }

  protected copyDiff(): void {
    const text = this.diff()
      .map((d) => {
        if (d.type === 'added') return `+ ${d.rightLine}`;
        if (d.type === 'removed') return `- ${d.leftLine}`;
        return `  ${d.leftLine}`;
      })
      .join('\n');
    navigator.clipboard.writeText(text);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  protected toggleViewMode(): void {
    this.viewMode.update((mode) => (mode === 'split' ? 'unified' : 'split'));
  }

  protected onLeftChange(val: string): void {
    this.leftText.set(val);
  }

  protected onRightChange(val: string): void {
    this.rightText.set(val);
  }

  protected getLineClass(type: DiffType): string {
    if (type === 'added') return 'bg-emerald-950/60 border-l-2 border-emerald-500';
    if (type === 'removed') return 'bg-red-950/60 border-l-2 border-red-500';
    return 'border-l-2 border-transparent';
  }

  protected getLineNumClass(type: DiffType): string {
    if (type === 'added') return 'text-emerald-500 bg-emerald-950/30';
    if (type === 'removed') return 'text-red-400 bg-red-950/30';
    return 'text-muted-foreground/50 bg-slate-900/40';
  }

  private lcs(a: string[], b: string[]): number[][] {
    const m = a.length;
    const n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    return dp;
  }

  private computeDiff(left: string, right: string): DiffLine[] {
    const aLines = left.split('\n');
    const bLines = right.split('\n');
    const dp = this.lcs(aLines, bLines);

    const result: DiffLine[] = [];
    let i = aLines.length;
    let j = bLines.length;
    const ops: Array<'equal' | 'removed' | 'added'> = [];

    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && aLines[i - 1] === bLines[j - 1]) {
        ops.push('equal');
        i--;
        j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        ops.push('added');
        j--;
      } else {
        ops.push('removed');
        i--;
      }
    }

    ops.reverse();

    let li = 0;
    let ri = 0;

    for (const op of ops) {
      if (op === 'equal') {
        result.push({
          type: 'equal',
          leftLine: aLines[li],
          rightLine: bLines[ri],
          leftNum: li + 1,
          rightNum: ri + 1
        });
        li++;
        ri++;
      } else if (op === 'removed') {
        result.push({
          type: 'removed',
          leftLine: aLines[li],
          rightLine: null,
          leftNum: li + 1,
          rightNum: null
        });
        li++;
      } else {
        result.push({
          type: 'added',
          leftLine: null,
          rightLine: bLines[ri],
          leftNum: null,
          rightNum: ri + 1
        });
        ri++;
      }
    }

    return result;
  }
}
export default DiffComponent;
