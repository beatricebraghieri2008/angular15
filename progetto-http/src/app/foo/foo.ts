import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-foo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './foo.html', 
  styleUrl: './foo.css'
})
export class FooComponent {
  data!: Object;
  loading: boolean = false;
  o!: Observable<Object>;
  oPost!: Observable<Object>; // Per la POST

  constructor(public http: HttpClient) {}

  // Richiesta GET (quella che hai già fatto)
  makeRequest(): void {
    this.loading = true; 
    this.o = this.http.get('https://jsonplaceholder.typicode.com/posts/1');
    this.o.subscribe(d => {
      this.data = d;
      this.loading = false;
    });
  }

  // Richiesta POST (Invia dati)
  makePostRequest(): void {
    this.loading = true;
    this.oPost = this.http.post('https://jsonplaceholder.typicode.com/posts', 
      JSON.stringify({
        body: 'bar',
        title: 'foo',
        userId: 1
      })
    );
    this.oPost.subscribe(d => {
      this.data = d;
      this.loading = false;
    });
  }
}