import { loadHistory } from './history';

beforeEach(() => localStorage.clear());

test('returns an empty list when nothing is saved', () => {
  expect(loadHistory()).toEqual([]);
});

test('returns the saved rolls', () => {
  const rolls = [{ timestamp: 1, dice: ['D6'], total: 4 }];
  localStorage.setItem('rollHistory', JSON.stringify(rolls));
  expect(loadHistory()).toEqual(rolls);
});

test('returns an empty list when the saved value is corrupt', () => {
  localStorage.setItem('rollHistory', '{not json');
  expect(loadHistory()).toEqual([]);
});
