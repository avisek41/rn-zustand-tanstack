/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';

test('renders app root without crashing', () => {
  const { toJSON } = render(<App />);
  expect(toJSON()).toBeTruthy();
});
