import { Component, signal, computed } from '@angular/core';

interface DecodedJwt {
  header: any;
  payload: any;
  rawHeader: string;
  rawPayload: string;
  rawSignature: string;
}

@Component({
  selector: 'app-jwt',
  standalone: true,
  templateUrl: './jwt.component.html'
})
export class JwtComponent {
  protected readonly jwt = signal('');

  protected readonly decoded = computed<DecodedJwt | null>(() => {
    const token = this.jwt().trim();
    if (!token) return null;
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;

      // Base64Url decode helper (replaces URL-safe characters with standard ones)
      const base64UrlDecode = (str: string) => {
        let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        // Add padding
        while (base64.length % 4) {
          base64 += '=';
        }
        return atob(base64);
      };

      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));

      return {
        header,
        payload,
        rawHeader: parts[0],
        rawPayload: parts[1],
        rawSignature: parts[2]
      };
    } catch (e) {
      return null;
    }
  });

  protected onJwtChange(val: string): void {
    this.jwt.set(val);
  }

  protected formatJson(obj: any): string {
    if (!obj) return 'Invalid token';
    return JSON.stringify(obj, null, 2);
  }
}
export default JwtComponent;
