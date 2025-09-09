import { Component } from '@angular/core';
import { Country } from '../../../data/country';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.scss'
})
export class DetailsPage {
country?: Country;

  constructor(
    private route: ActivatedRoute,
    private countryService: CountryService,
    private scrollService: ScrollService
  ) {}

  ngOnInit(): void {
    // get the country id from the route params
    const countryId = this.route.snapshot.paramMap.get('id');
    if (countryId) {
      this.country = this.countryService.getCountryById(countryId);
    }
    console.log('Country details:', this.country);
  }

    onContainerScroll(event: Event) {
      const target = event.target as HTMLElement;
      this.scrollService.setScrollTop(target.scrollTop);
    }
}
