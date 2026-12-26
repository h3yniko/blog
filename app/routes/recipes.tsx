import { Link } from "react-router";
import { recipes } from "app/modules/recipes";

export function meta() {
  return [{ title: "Recipes - Nick K blog" }];
}

export default function Recipes() {
  return (
    <main>
      <p>
        <Link to="/" reloadDocument>
          Home
        </Link>
      </p>
      <section>
        <h2>Recipes</h2>
        <ul>
          {recipes.map((recipe) => (
            <li key={recipe.slug}>
              <Link to={`/recipes/${recipe.slug}`} reloadDocument>
                {recipe.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
