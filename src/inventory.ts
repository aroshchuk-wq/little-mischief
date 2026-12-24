export class Inventory {
  bag: number[] = [];
  selected = -1;
  select(i: number) {
    const id = this.bag[i] ?? -1;
    this.selected = id === this.selected ? -1 : id;
  }
  use(id: number) {
    this.bag = this.bag.filter((n) => n !== id);
    this.selected = -1;
  }
}
