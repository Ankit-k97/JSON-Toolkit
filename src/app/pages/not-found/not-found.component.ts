import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="h-full flex flex-col items-center justify-center space-y-4 min-h-[400px]">
      <h1 class="text-4xl font-bold tracking-tight text-primary">404</h1>
      <p class="text-muted-foreground text-sm">Page not found</p>
      <a
        routerLink="/"
        class="bg-primary text-primary-foreground hover:bg-primary/95 px-5 py-2.5 rounded-md font-medium text-sm transition-colors cursor-pointer"
      >
        Back to Home
      </a>
    </div>
  `
})
export class NotFoundComponent {}
export default NotFoundComponent;
