import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomePage {
  
  constructor(private router: Router) {}
  public navigateFn(type: string) {
    console.log(type);
    this.router.navigate([`/${type}`]);
  }
}
