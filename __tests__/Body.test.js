import "@testing-library/jest-dom";
import Body from "../components/Body";
import { render, act, screen, fireEvent } from "@testing-library/react";
import BodyData from "../mocks/BodyData.json";
import ResData from "../mocks/ResData.json";
import { BrowserRouter } from "react-router";
import ResMenu from "../components/resMenu";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(BodyData),
  }),
);

it("should render 8 cards", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <Body />
      </BrowserRouter>,
    ),
  );

  const cards = screen.getAllByTestId("res-card");
  expect(cards.length).toBe(7);
});

it("should take to menu on click", async () => {
  global.fetch = jest
    .fn()
    .mockImplementationOnce(() =>
      Promise.resolve({
        json: () => Promise.resolve(BodyData), // First fetch for <Body />
      }),
    )
    .mockImplementationOnce(() =>
      Promise.resolve({
        json: () => Promise.resolve(ResData), // Second fetch for <ResMenu />
      }),
    );

  await act(async () =>
    render(
      <BrowserRouter>
        <Body />
        <ResMenu />
      </BrowserRouter>,
    ),
  );

  const buttons = await screen.findAllByText("View Details");
  fireEvent.click(buttons[0]);

  const menu = screen.getByTestId("menu-heading");
  expect(menu).toBeInTheDocument();
});
