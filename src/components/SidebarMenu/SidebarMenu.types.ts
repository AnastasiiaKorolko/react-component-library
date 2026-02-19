export interface MenuItem {
  label: string;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  items: MenuItem[];
  onClose: () => void;
}