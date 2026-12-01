import { render, screen } from '@testing-library/react';
import Results from './Results';

test('shows the dice total plus modifier', () => {
  const results = [
    { die: 'D6', result: 4 },
    { die: 'D8', result: 5 },
  ];
  render(<Results results={results} total={11} discardedRoll={[]} />);
  expect(screen.getByText('11')).toBeInTheDocument();
  expect(screen.getByText('+ 2')).toBeInTheDocument();
});
