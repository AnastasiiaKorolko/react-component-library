import React, { useState } from 'react';
import { Toast } from './Toast';

export default {
  title: 'Components/Toast',
  component: Toast
};

export const SuccessToast = () => {
  const [show, setShow] = useState(true);
  return show ? (
    <Toast message="Success!" type="success" onClose={() => setShow(false)} />
  ) : null;
};

export const ErrorToast = () => {
  const [show, setShow] = useState(true);
  return show ? (
    <Toast message="Error!" type="error" onClose={() => setShow(false)} />
  ) : null;
};
