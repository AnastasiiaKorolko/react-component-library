import React, { useState } from 'react';
import { Input } from './Input';

export default {
  title: 'Components/Input',
  component: Input
};

export const Text = () => {
  const [value, setValue] = useState('');
  return <Input value={value} onChange={setValue} placeholder="Text input" />;
};

export const Password = () => {
  const [value, setValue] = useState('');
  return <Input type="password" value={value} onChange={setValue} />;
};

export const Clearable = () => {
  const [value, setValue] = useState('Hello');
  return <Input value={value} onChange={setValue} clearable />;
};
