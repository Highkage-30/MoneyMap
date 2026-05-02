// core/providers/MenuProvider.tsx

import React, { createContext, useContext, useState } from "react";

type MenuItem = string;

interface MenuContextType {
  menu: MenuItem[];
  fetchMenu: () => Promise<void>;
}

const MenuContext = createContext<MenuContextType>({
  menu: [],
  fetchMenu: async () => {},
});

export const useMenu = () => useContext(MenuContext);

export const MenuProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  const fetchMenu = async () => {
    const data = [
      "bank",
      "account",
      "sample/test",
      "test_menu",
    ];

    setMenu(data);
  };

  return (
    <MenuContext.Provider value={{ menu, fetchMenu }}>
      {children}
    </MenuContext.Provider>
  );
};