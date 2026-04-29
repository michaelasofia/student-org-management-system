import { Component } from '@angular/core';

@Component({
  selector: 'app-organizations',
  standalone: true,
  imports: [],
  templateUrl: './organizations.html',
  styleUrl: './organizations.css'
})
export class Organizations {
  apply(orgName: string) {
    alert(`Application submitted for ${orgName}.`);
  }
}