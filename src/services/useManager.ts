import { useState, useEffect } from "react";
import { BaseManager } from "./BaseManager";

export function useManager<T extends { id: string }>(manager: BaseManager<T>) {
  const [items, setItems] = useState<T[]>(manager.list());

  useEffect(() => {
    const unsubscribe = manager.subscribe(() => {
      setItems(manager.list());
    });
    return () => unsubscribe();
  }, [manager]);

  return items;
}
