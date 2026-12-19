# PokeDex Search (PokeDeckApi)

A lightweight, zero-dependency Pokédex web app built with HTML, CSS, and vanilla JavaScript that fetches Pokémon names and sprites from the [PokéAPI](https://pokeapi.co/).

## Features

- Search Pokémon by name (case-insensitive, whitespace-trimmed)
- Fetches live data and sprites from `https://pokeapi.co/api/v2/pokemon/{name}`
- Smooth fade/slide reveal (`.result.show`) and pixel-art sprite rendering
- Handles invalid/not-found searches with user-friendly feedback

## Project Structure

```text
pokedex-api-app/
├── index.html   # Card layout, search input, and result container
├── main.css     # Neo-brutalist card styling, transitions, and centering
└── app.js       # Fetch logic, DOM updates, and error handling
