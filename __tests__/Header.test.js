import { render, screen } from "@testing-library/react";
import Header from "../components/Header";
import { BrowserRouter as Router } from "react-router-dom";
import { TextEncoder, TextDecoder } from "util";
import { Provider } from "react-redux";
import appCart from "../utils/AppCart";
import "@testing-library/jest-dom";

it("Should render the Header component with Cart items 0", async () => {
  render(
    <Router>
      <Provider store={appCart}>
        <Header />
      </Provider>
    </Router>,
  );

  const cart = await screen.findByText("Cart 0");
  expect(cart).toBeInTheDocument();
});
