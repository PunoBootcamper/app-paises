import { RESTCountry } from "../interfaces/rest-country.interface";

export class CountryMapper {
    static mapRestCountryToCountry(restCountry: RESTCountry):Country{
        return {
            cca2: restCountry.cca2,
            name: restCountry.translations["spa"].common ?? restCountry.name.common,
            capital: restCountry.capital.join(','),
            flag:  restCountry.flag,
            flagSvg: restCountry.flags.svg,
            population: restCountry.population
        }
    }
    static mapRestCountriesToCountries(restCountries: RESTCountry[]):Country[]{
        return restCountries.map(CountryMapper.mapRestCountryToCountry)
    }
}