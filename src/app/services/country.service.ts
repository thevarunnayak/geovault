import { Injectable } from '@angular/core';
import { ContinentGroup, countries, Country } from '../../data/country';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private countries: Country[] = countries;

  // --- flat country list ---
  private batchSize = 21;
  private currentIndex = 0;
  private currentData: Country[] = [];

  // --- continent view ---
  private groupedContinents: ContinentGroup[] = [];
  private continentBatchSize = 1; // load 1 continent at a time
  private continentIndex = 0;
  private currentContinentData: ContinentGroup[] = [];

  constructor() {}

  // -------- Normal country list ----------
  private sortCountries(type: string) {
    switch (type) {
      case 'a-z':
        this.countries.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'z-a':
        this.countries.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }
  }

  /** reset and get first batch of countries */
  resetAndSort(type: 'a-z' | 'z-a'): Country[] {
    this.sortCountries(type);
    this.currentIndex = 0;
    this.currentData = [];
    return this.getNextBatch();
  }

  /** get next batch of countries */
  getNextBatch(): Country[] {
    const next = this.countries.slice(this.currentIndex, this.currentIndex + this.batchSize);
    this.currentIndex += this.batchSize;
    this.currentData = [...this.currentData, ...next];
    return this.currentData;
  }

  // -------- Continent view ----------
  /** reset and group countries by continent */
  resetAndGroupByContinent(): ContinentGroup[] {
    const groups: { [key: string]: Country[] } = {};
    this.countries.forEach(c => {
      if (!groups[c.continent]) {
        groups[c.continent] = [];
      }
      groups[c.continent].push(c);
    });

    this.groupedContinents = Object.keys(groups).map(cont => ({
      name: cont,
      data: groups[cont].sort((a, b) => a.name.localeCompare(b.name))
    }));

    this.continentIndex = 0;
    this.currentContinentData = [];
    return this.getNextContinentBatch();
  }

  /** get next continent batch */
  getNextContinentBatch(): ContinentGroup[] {
    const next = this.groupedContinents.slice(
      this.continentIndex,
      this.continentIndex + this.continentBatchSize
    );
    this.continentIndex += this.continentBatchSize;
    this.currentContinentData = [...this.currentContinentData, ...next];
    return this.currentContinentData;
  }

  // fetch a country by its id
  getCountryById(id: string): Country | undefined {
    return this.countries.find(c => c.id === id);
  }
}


