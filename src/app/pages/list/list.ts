import { Component } from '@angular/core';
import { ContinentGroup, Country } from '../../../data/country';
import { CountryService } from '../../services/country.service';
import { ScrollService } from '../../services/scroll.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {
  countries: Country[] = [];
  continents: ContinentGroup[] = [];
  isContinentView = false;
  private scrollTimeout: any;

  constructor(
    private countryService: CountryService,
    private scrollService: ScrollService,
    private router: Router
  ) {}

  ngOnInit() {
    // default load: countries a-z
    this.countries = this.countryService.resetAndSort('a-z');
  }

  onSortChange(event: any) {
    const value = event.target.value;

    if (value === 'continent') {
      this.isContinentView = true;
      this.continents = this.countryService.resetAndGroupByContinent();
    } else {
      this.isContinentView = false;
      this.countries = this.countryService.resetAndSort(value as 'a-z' | 'z-a');
    }
  }

  onContainerScroll(event: Event) {
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }

    this.scrollTimeout = setTimeout(() => {
      const target = event.target as HTMLElement;
      this.scrollService.setScrollTop(target.scrollTop);

      const scrollTop = target.scrollTop;
      const clientHeight = target.clientHeight;
      const scrollHeight = target.scrollHeight;

      console.log(
        'scrollTop + clientHeight =',
        scrollTop + clientHeight,
        'scrollHeight =',
        scrollHeight
      );

      if (scrollTop + clientHeight >= scrollHeight - 200) {
        if (this.isContinentView) {
          this.continents = this.countryService.getNextContinentBatch();
        } else {
          this.countries = this.countryService.getNextBatch();
        }
      }
    }, 10);
  }

  onCountryClick(countryId: string) {
    // navigate to details page
    this.router.navigate(['/country', countryId]);
  }
}
