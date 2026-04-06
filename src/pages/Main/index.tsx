import React from "react";
import { Container } from "./styles";
import HomeView from "../../views/Home";

export const MainPage: React.FC = () => {
  return (
    <Container>
      <HomeView />
    </Container>
  );
};