import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-aws-s3-' + new Date().toISOString());
  protected message = signal('');

  // protected userId = signal<string>('');
  // protected username = signal<string>('');
  protected email = signal<string>('');
  protected users = signal<any>([]);

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.http.get('http://localhost:3000/users').subscribe({
      next: (response:any) => {
        console.log(response);
        //console.log(response.message);
        //this.message.set(response.message);
        this.users.set(response);
      },
      error: err => { console.error(err); },
      complete: () => { console.log('completed...') }
    });
  }

  createUser() {
    // console.log(this.userId);
    // console.log(this.username);
    this.http
      .post('http://localhost:3000/users', { email: this.email() })
      .subscribe({
        next: response => { 
          console.log(response);
          this.getUsers();
        },
        error: err => { console.error(err); },
        complete: () => { console.log('completed...');}
      });
  }
}
