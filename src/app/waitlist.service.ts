// src/app/waitlist.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface WaitlistEntry {
  name: string;
  phone: string;
  pincode: string;
  variety: string;
  createdAt?: string;
  ip?: string;
}

interface WaitlistResponse {
  ok: true;
  id: string;
  data: WaitlistEntry;
}

@Injectable({ providedIn: 'root' })
export class WaitlistService {
  /**
   * Prefer runtime-configured global so you don't rebuild when function URL changes.
   * Fallback to the deployed function URL (note the internal route path `/add-waitlist`).
   */
  private endpoint =
    (window as any).waitlistFnUrl ||
    'https://us-central1-grolocalwebsite.cloudfunctions.net/addWaitlist/add-waitlist';

  constructor(private http: HttpClient) {}

  /**
   * Add an entry to waitlist via Cloud Function.
   * Returns the server-saved document data on success.
   */
  async add(entry: Partial<WaitlistEntry>): Promise<WaitlistEntry> {
    const payload = {
      name: String(entry.name || '').trim(),
      phone: String(entry.phone || '').trim(),
      pincode: String(entry.pincode || '').trim(),
      variety: String(entry.variety || '').trim(),
    };

    try {
      const res = await firstValueFrom(
        this.http.post<WaitlistResponse>(this.endpoint, payload, {
          headers: { 'Content-Type': 'application/json' },
        })
      );

      // server returns res.data which already contains createdAt as ISO string
      return res.data;
    } catch (err) {
      // Normalize the error so caller can show human-friendly message
      let message = 'Unknown error';

      if (err instanceof HttpErrorResponse) {
        // If server validated payload it returns { ok:false, errors: [...] }
        if (err.error && typeof err.error === 'object') {
          const body = err.error as any;
          if (Array.isArray(body.errors) && body.errors.length > 0) {
            message = body.errors.join('; ');
          } else if (body.error && typeof body.error === 'string') {
            message = body.error;
          } else if (body.ok === false) {
            message = JSON.stringify(body);
          } else {
            message = `${err.statusText || 'HTTP Error'} (${err.status || 0})`;
          }
        } else {
          message = `${err.statusText || 'HTTP Error'} (${err.status || 0})`;
        }
      } else if (err && (err as any).message) {
        message = (err as any).message;
      }

      throw new Error(message);
    }
  }

  /** Optional helper to override the endpoint at runtime (useful for local testing) */
  setFunctionUrl(url: string) {
    this.endpoint = url;
  }
}