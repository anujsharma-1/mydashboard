import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Calculator } from './calculator';

test('calculates profit when selling price exceeds cost price', async () => {
  render(<Calculator />);

  await userEvent.type(screen.getByLabelText(/cost price/i), '100');
  await userEvent.type(screen.getByLabelText(/selling price/i), '135');
  await userEvent.click(screen.getByRole('button', { name: /calculate/i }));

  expect(screen.getByText(/profit/i)).toBeInTheDocument();
  expect(screen.getByText(/35/i)).toBeInTheDocument();
});
