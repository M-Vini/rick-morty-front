import { fetchCharacters } from "@/lib/api";
import CharactersList from "./CharactersList/chactersList";
import styles from "./page.module.css";

const Page = async () => {
  try {
    const characters = await fetchCharacters();
    return (
      <div className={styles.container}>
        <h1>Bem-vindo ao Rick and Morty App</h1>
        <CharactersList characters={characters} />
      </div>
    )
  } catch {
    return [];
  }
}

export default Page;