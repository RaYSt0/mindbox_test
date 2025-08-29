import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Тесты ключевой функциональности
test('добавляет новую задачу', () => {
  render(<App />);
  const input = screen.getByPlaceholderText('Что нужно сделать?');
  fireEvent.change(input, { target: { value: 'Тестовая задача' } });
  fireEvent.submit(input.closest('form')!);

  expect(screen.getByText('Тестовая задача')).toBeInTheDocument();
});

test('отмечает задачу как выполненную', () => {
  render(<App />);
  const input = screen.getByPlaceholderText('Что нужно сделать?');
  fireEvent.change(input, { target: { value: 'Задача для теста' } });
  fireEvent.submit(input.closest('form')!);

  const checkbox = screen.getByRole('checkbox');
  fireEvent.click(checkbox);

  expect(checkbox).toBeChecked();
});

test('фильтрует активные задачи', () => {
  render(<App />);
  // Добавляем задачи
  const input = screen.getByPlaceholderText('Что нужно сделать?');
  fireEvent.change(input, { target: { value: 'Активная' } });
  fireEvent.submit(input.closest('form')!);
  fireEvent.change(input, { target: { value: 'Завершенная' } });
  fireEvent.submit(input.closest('form')!);

  const checkbox = screen.getAllByRole('checkbox')[1];
  fireEvent.click(checkbox);

  fireEvent.click(screen.getByText('Активные'));

  expect(screen.getByText('Активная')).toBeInTheDocument();
  expect(screen.queryByText('Завершенная')).not.toBeInTheDocument();
});

test('очищает завершенные задачи', () => {
  render(<App />);
  const input = screen.getByPlaceholderText('Что нужно сделать?');
  fireEvent.change(input, { target: { value: 'Завершенная' } });
  fireEvent.submit(input.closest('form')!);

  const checkbox = screen.getByRole('checkbox');
  fireEvent.click(checkbox);

  fireEvent.click(screen.getByText('Очистить завершенные'));

  expect(screen.queryByText('Завершенная')).not.toBeInTheDocument();
});