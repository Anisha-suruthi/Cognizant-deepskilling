import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('BloggerApp Integration Tests', () => {
  test('renders all three component section headers', () => {
    render(<App />);

    const courseHeader = screen.getByRole('heading', { level: 2, name: /course details/i });
    const bookHeader = screen.getByRole('heading', { level: 2, name: /book details/i });
    const blogHeader = screen.getByRole('heading', { level: 2, name: /blog details/i });

    expect(courseHeader).toBeInTheDocument();
    expect(bookHeader).toBeInTheDocument();
    expect(blogHeader).toBeInTheDocument();
  });
  test('renders course items correctly', () => {
    render(<App />);
    expect(screen.getByText('Angular')).toBeInTheDocument();
    expect(screen.getByText('4/5/2021')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('6/3/20201')).toBeInTheDocument();
  });
  test('renders book items correctly', () => {
    render(<App />);
    expect(screen.getByText('Master React')).toBeInTheDocument();
    expect(screen.getByText('670')).toBeInTheDocument();
    expect(screen.getByText('Deep Dive into Angular 11')).toBeInTheDocument();
    expect(screen.getByText('800')).toBeInTheDocument();
    expect(screen.getByText('Mongo Essentials')).toBeInTheDocument();
    expect(screen.getByText('450')).toBeInTheDocument();
  });
  test('renders blog items correctly', () => {
    render(<App />);

    expect(screen.getByText('React Learning')).toBeInTheDocument();
    expect(screen.getByText('Stephen Biz')).toBeInTheDocument();
    expect(screen.getByText('Welcome to learning React!')).toBeInTheDocument();

    expect(screen.getByText('Installation')).toBeInTheDocument();
    expect(screen.getByText('Schewzdenier')).toBeInTheDocument();
    expect(screen.getByText('You can install React from npm.')).toBeInTheDocument();
  });
  test('toggles Course Details conditional rendering on button click', () => {
    render(<App />);
    expect(screen.getByText('Angular')).toBeInTheDocument();
    const toggleButton = screen.getByRole('button', { name: /toggle course details/i });
    fireEvent.click(toggleButton);
    expect(screen.getByText(/no courses available at the moment/i)).toBeInTheDocument();
    expect(screen.queryByText('Angular')).not.toBeInTheDocument();
    fireEvent.click(toggleButton);
    expect(screen.getByText('Angular')).toBeInTheDocument();
  });

});