import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

interface NavItem {
  href: string;
  label: string;
  iconName: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('DevDock');
  protected readonly isMobileOpen = signal(false);

  protected readonly navItems: NavItem[] = [
    { href: '/', label: 'JSON Formatter', iconName: 'json' },
    { href: '/gzip', label: 'Gzip Tools', iconName: 'gzip' },
    { href: '/image-compressor', label: 'Image Compressor', iconName: 'image' },
    { href: '/base64', label: 'Base64 Converter', iconName: 'base64' },
    { href: '/jwt', label: 'JWT Decoder', iconName: 'jwt' },
    { href: '/url', label: 'URL Encoder', iconName: 'url' },
    { href: '/hash', label: 'Hash Generator', iconName: 'hash' },
    { href: '/text', label: 'Text Utilities', iconName: 'text' },
    { href: '/qr', label: 'QR Generator', iconName: 'qr' },
    { href: '/diff', label: 'Diff Checker', iconName: 'diff' },
  ];

  protected toggleMobileMenu(): void {
    this.isMobileOpen.update(v => !v);
  }

  protected closeMobileMenu(): void {
    this.isMobileOpen.set(false);
  }
}
