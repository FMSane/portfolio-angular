import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/send-email'; // URL de tu backend Go

  sendMessage(data: { name: string; email: string; message: string }) {
    return this.http.post(this.apiUrl, data);
  }
}