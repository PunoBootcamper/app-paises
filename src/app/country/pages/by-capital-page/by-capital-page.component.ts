import { Component, inject, resource, signal } from '@angular/core';
import { CountryListComponent } from '../../components/country-list/country-list.component';
import { SearchInputComponent } from '../../components/search-input/search-input.component';
import { CountryService } from '../../services/country.service';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-by-capital-page',
  imports: [CountryListComponent, SearchInputComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {
  countryService = inject(CountryService);

  

  query = signal('');

  countriesResource = rxResource({
    defaultValue: [], // evita undefined en el template
    params: () => this.query(), // se recalcula cuando cambia query
    stream: ({ params }) => {
      if (!params) return of([]);
      return this.countryService.searchByCapital(params);
    }, // no llamar API con cadena vacía
  });
  /*isLoading = signal(false);
  isError = signal<string|null>(null);
  countries = signal<Country[]>([]);*/
  /*
  onSearch(query: string) {
    if(this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCapital(query).subscribe(
      {
        next: (countries) =>{
          this.isLoading.set(false);
          this.countries.set(countries);
        },
        error: (err) =>{
          this.isLoading.set(false);
          this.countries.set([]);
          this.isError.set(err)
        }
      }
    );
  }*/
}
