export class BaseManager<T extends { id: string }> {
  protected items: T[] = [];
  protected listeners: (() => void)[] = [];

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  protected notifyDataChanged() {
    this.listeners.forEach((l) => l());
  }

  add(item: T) {
    this.items.push(item);
    this.notifyDataChanged();
  }

  remove(id: string) {
    this.items = this.items.filter((item) => item.id !== id);
    this.notifyDataChanged();
  }

  find(id: string): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  update(id: string, updatedItem: Partial<T>) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.items[index] = { ...this.items[index], ...updatedItem };
      this.notifyDataChanged();
    }
  }

  list(): T[] {
    return [...this.items];
  }
}
