import { Component, OnInit } from '@angular/core';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class NavbarComponent implements OnInit {
  isVisible = true;
  lastScrollTop = 0;

  constructor(private scrollService: ScrollService) {}

  ngOnInit() {
    this.scrollService.scrollTop$.subscribe(currentScroll => {
      if (currentScroll <= 0) {
        this.isVisible = true; // always show at very top
      } else if (currentScroll > this.lastScrollTop) {
        this.isVisible = false; // scrolling down → hide
      } else {
        this.isVisible = true; // scrolling up → show
      }
      this.lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    });
  }
}
