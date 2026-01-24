import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important for lists
import { BUSINESS_CONFIG } from './business-config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  data = BUSINESS_CONFIG; // This makes 'data' usable in HTML
}