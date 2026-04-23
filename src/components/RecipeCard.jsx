import styled from "styled-components";
import Difficulty from "./Difficulty";

const Card = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 15px;
  width: 260px;
`;

const Image = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 15px;
`;

const Title = styled.h3`
  margin: 10px 0;
`;

const Info = styled.div`
  display: flex;
  gap: 10px;
  font-size: 12px;
  color: gray;
  margin-bottom: 10px;
`;

export default function RecipeCard({ recipe }) {
  return (
    <Card>
      <Image src={recipe.image} alt="" />
      <Title>{recipe.title}</Title>

      <Info>
        <span>⏱ {recipe.time} min</span>
        <span>🍽 {recipe.servings} servings</span>
        <span>🔥 {recipe.calories} cal</span>
      </Info>

      <Difficulty level={recipe.difficulty} />
    </Card>
  );
}