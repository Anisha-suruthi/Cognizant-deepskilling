import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Increment button', () => {
  render(<App />);
  const incrementButton = screen.getByText(/increment/i);
  expect(incrementButton).toBeInTheDocument();
});