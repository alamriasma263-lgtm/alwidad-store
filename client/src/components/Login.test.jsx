import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";

import Login from "../Login";
import { store } from "../store/store";

const renderUI = () =>
  render(
    <Provider store={store}>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </Provider>
  );

describe("Login Component", () => {
  it("renders email input", () => {
    renderUI();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
  });

  it("renders password input", () => {
    renderUI();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
  });

  it("renders login button", () => {
    renderUI();
    expect(
      screen.getByRole("button", { name: /login/i })
    ).toBeInTheDocument();
  });

  it("renders register link", () => {
    renderUI();
    expect(screen.getByText(/create an account/i)).toBeInTheDocument();
  });
});