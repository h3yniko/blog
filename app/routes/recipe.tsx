import { Link } from "react-router";
import type { Route } from "./+types/recipe";
import { Checklist, Check } from "app/components/checklist";
import { recipes } from "app/modules/recipes";

export function loader({ params }: Route.LoaderArgs) {
  const recipe = recipes.find((recipe) => recipe.slug === params.slug);
  if (!recipe) {
    throw new Response("Recipe not found", { status: 404 });
  }
  return recipe;
}

export function meta({ data }: Route.MetaArgs) {
  return [{ title: `${data?.name ?? "Recipe"} - Nick K blog` }];
}

export default function Recipe({ loaderData: recipe }: Route.ComponentProps) {
  return (
    <main>
      <p>
        <Link to="/recipes" reloadDocument>
          Recipes
        </Link>
      </p>
      <h1>{recipe.name}</h1>
      <Checklist>
        {recipe.instructions.map((item) => (
          <Check key={item}>{item}</Check>
        ))}
      </Checklist>
    </main>
  );
}
