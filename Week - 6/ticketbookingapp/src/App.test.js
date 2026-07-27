import { render, screen } from '@testing-library/react';
import App from './App';

test('displays Please sign up initially', () => {
  render(<App />);

  const message = screen.getByText(/please sign up/i);

  expect(message).toBeInTheDocument();
});

test('displays Welcome back after login', () => {
  render(<App />);

  const loginButton = screen.getByRole('button', {
    name: /login/i
  });

  loginButton.click();

  const message = screen.getByText(/welcome back/i);

  expect(message).toBeInTheDocument();
});

test('displays Please sign up after logout', () => {
  render(<App />);

  const loginButton = screen.getByRole('button', {
    name: /login/i
  });

  loginButton.click();

  const logoutButton = screen.getByRole('button', {
    name: /logout/i
  });

  logoutButton.click();

  const message = screen.getByText(/please sign up/i);

  expect(message).toBeInTheDocument();
});