import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [FormsModule, HttpClientModule], // 👈 ВАЖНО
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {

  name = '';
  phone = '';
  email = '';
  style = '';

  constructor(private http: HttpClient) {}

  register() {

    console.log("NAME:", this.name);
    console.log("PHONE:", this.phone);

    const data = {
      name: this.name,
      phone: this.phone,
      email: this.email,
      style: this.style
    };

    console.log("DATA:", data);

    this.http.post('http://localhost:3000/api/registrations', data)
      .subscribe({
        next: (res) => {
  console.log("FULL RESPONSE:");
  console.log(JSON.stringify(res, null, 2));
  alert("Успешно отправлено");
},
        error: (err) => {
          console.log(err);
          alert("Ошибка сервера");
        }
      });
  }
}


