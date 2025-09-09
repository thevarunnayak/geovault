import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Loader } from './components/loader/loader';
import { LoaderService } from './services/loader.service';
import { NavbarComponent } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Loader, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('geo-vault-ang');
  constructor(private loaderService: LoaderService) {}
    ngOnInit(): void {
    // Show loader on app start
    this.loaderService.show();

    // Hide loader after 3 seconds
    setTimeout(() => {
      this.loaderService.hide();
    }, 3000);
  }
}
