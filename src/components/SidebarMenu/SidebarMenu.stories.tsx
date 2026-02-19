import React, { useState } from 'react';
import { SidebarMenu } from './SidebarMenu';
import type { MenuItem } from './SidebarMenu.types';

export default {
  title: 'Components/SidebarMenu',
  component: SidebarMenu
};

const items: MenuItem[] = [
  { label: 'Home' },
  { label: 'About', children: [{ label: 'Team' }, { label: 'Contact' }] },
  { label: 'Services' }
];

export const Default = () => {
  const [open, setOpen] = useState(true);
  return <SidebarMenu isOpen={open} items={items} onClose={() => setOpen(false)} />;
};
