import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders authentication screen when there is no session", async () => {
  window.localStorage.clear();

  render(<App />);

  expect(await screen.findByText("Connexion")).toBeInTheDocument();
  expect(screen.getByText("Inscription")).toBeInTheDocument();
});
