import { useEffect, useState } from "react";
import Card from "./components/Card.jsx";
import "./App.css";

// Number of items to play games with
const MEMORY_GAME_ITEMS = 12;

// National Pokedex IDs of the first-stage starters (Grass, Fire, Water), Gen 1-9
const STARTER_POKEDEX_NUMBERS = [
  1,
  4,
  7, // Bulbasaur, Charmander, Squirtle
  152,
  155,
  158, // Chikorita, Cyndaquil, Totodile
  252,
  255,
  258, // Treecko, Torchic, Mudkip
  387,
  390,
  393, // Turtwig, Chimchar, Piplup
  495,
  498,
  501, // Snivy, Tepig, Oshawott
  650,
  653,
  656, // Chespin, Fennekin, Froakie
  722,
  725,
  728, // Rowlet, Litten, Popplio
  810,
  813,
  816, // Grookey, Scorbunny, Sobble
  906,
  909,
  912, // Sprigatito, Fuecoco, Quaxly
];

/**
 * Fetches a Pokémon from PokeAPI.
 *
 * @param {number} id - National Pokédex number.
 * @returns {Promise<{name: string, url: string, picked: boolean}>} The Pokémon's name,
 *   front sprite URL, and a `picked` flag initialised to false.
 */
async function fetchPokemon(id) {
  console.log(`Fetching for id: ${id}`);
  const pokemonEndpoint = "https://pokeapi.co/api/v2/pokemon";
  let url = `${pokemonEndpoint}/${id}`;
  const response = await fetch(url);
  const json = await response.json();
  return { name: json.name, url: json.sprites.front_default, picked: false };
}

/**
 *	Shuffles an array (not in place)
 *  @param {Array} list - The array to shuffle
 *  @returns {Array} The shuffled array
 */
function shuffled(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

/**
 * Trick to only run the initialization effect once (or twice in strict mode)
 */
let didInit = false;

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(0);

  // Only for initialization
  useEffect(() => {
    if (!didInit) {
      didInit = true;
      // Choose MEMORY_GAME_ITEMS items from the list
      const randomArr = shuffled(STARTER_POKEDEX_NUMBERS).slice(
        0,
        MEMORY_GAME_ITEMS,
      );
      Promise.all(randomArr.map((id) => fetchPokemon(id))).then(setPokemonList);
    }
  }, []);

  function handleClick(name) {
    if (gameOver) return;
    const clicked = pokemonList.find((p) => p.name === name);
    if (!clicked.picked) {
      setScore((s) => s + 1);
      setPokemonList(
        shuffled(
          pokemonList.map((p) =>
            p.name === name ? { ...p, picked: true } : p,
          ),
        ),
      );
    } else {
      setGameOver(true);
    }
  }

  function reset() {
    setScore(0);
    setGameOver(false);
    const randomArr = shuffled(STARTER_POKEDEX_NUMBERS).slice(
      0,
      MEMORY_GAME_ITEMS,
    );
    Promise.all(randomArr.map((id) => fetchPokemon(id))).then(setPokemonList);
  }

  const pokemon = pokemonList.map((p) => (
    <Card
      key={p.name}
      name={p.name}
      url={p.url}
      onClick={() => handleClick(p.name)}
    />
  ));

  return (
    <>
      <h1>Pokemon Memory Game</h1>
      <div className="container">{pokemon}</div>
      <h2>Current score: {score}</h2>
      {gameOver && (
        <dialog id="game-dialog" open onClose={reset}>
          <p>Your score: {score}</p>
          <button commandfor="game-dialog" command="close">
            Retry
          </button>
        </dialog>
      )}
    </>
  );
}

export default App;
