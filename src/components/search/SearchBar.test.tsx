import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

vi.mock('../../hooks/useDebounce', () => ({
  useDebounce: (value: string) => value,
}));

vi.mock('../../hooks/useSearchHistory', () => ({
  useSearchHistory: () => ({
    history: [
      { id: '1', query: 'React tutorial', timestamp: Date.now() },
      { id: '2', query: 'TypeScript basics', timestamp: Date.now() },
    ],
    addSearch: vi.fn(),
  }),
}));

describe('SearchBar Integration', () => {
  let handleSearch: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    handleSearch = vi.fn();
  });

  it('renders search input', () => {
    render(<SearchBar onSearch={handleSearch} />);
    expect(screen.getByPlaceholderText('Search videos...')).toBeInTheDocument();
  });

  it('calls onSearch after debounce delay', async () => {
    render(<SearchBar onSearch={handleSearch} />);
    const user = userEvent.setup();

    const input = screen.getByRole('textbox');
    await user.type(input, 'React');

    await waitFor(
      () => {
        expect(handleSearch).toHaveBeenCalledWith('React');
      },
      { timeout: 1000 }
    );
  });

  it('shows search history on focus', async () => {
    render(<SearchBar onSearch={handleSearch} />);
    const user = userEvent.setup();

    const input = screen.getByRole('textbox');
    await user.click(input);

    expect(screen.getByText('React tutorial')).toBeInTheDocument();
    expect(screen.getByText('TypeScript basics')).toBeInTheDocument();
  });

  it('clears input when clear button is clicked', async () => {
    render(<SearchBar onSearch={handleSearch} />);
    const user = userEvent.setup();

    const input = screen.getByRole('textbox');
    await user.type(input, 'test query');

    const buttons = screen.getAllByRole('button');
    const clearButton = buttons[buttons.length - 1];
    await user.click(clearButton);

    expect(input).toHaveValue('');
  });
});
