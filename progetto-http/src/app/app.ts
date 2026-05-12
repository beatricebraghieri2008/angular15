import { Component } from '@angular/core';
import { FooComponent } from './foo/foo'; // Controlla che il percorso sia giusto!

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FooComponent], // Importiamo qui il componente Foo
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'progetto-http';
}