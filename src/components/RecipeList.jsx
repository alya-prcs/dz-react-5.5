import styled from "styled-components";
import RecipeCard from "./RecipeCard";

const List = styled.div`
  display: flex;
  gap: 20px;
  padding: 40px;
  flex-wrap: wrap;
`;

export default function RecipeList({ recipes }) {
  return (
    <List>
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} />
      ))}
    </List>
  );
}