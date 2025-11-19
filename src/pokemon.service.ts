import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class PokemonService {
    private readonly pokemonApiUrl = 'https://pokeapi.co/api/v2/pokemon';

    async getPokemon(name: string) {
        try {
            const response = await axios.get(
                `${this.pokemonApiUrl}/${name.toLowerCase()}`,
            );

            return {
                name: response.data.name,
                id: response.data.id,
                height: response.data.height,
                weight: response.data.weight,
                types: response.data.types.map((t: any) => t.type.name),
                image: response.data.sprites.other['official-artwork'].front_default,
                abilities: response.data.abilities.map((a: any) => a.ability.name),
            };
        } catch (error) {
            return {
                error: 'Pokemon tidak ditemukan',
                name: name,
            };
        }
    }
}