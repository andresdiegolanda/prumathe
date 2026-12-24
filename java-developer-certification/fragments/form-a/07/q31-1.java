public class Main {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    Shelf.Slot a = shelf.new Slot();
    Shelf.Slot b = shelf.new Slot();
    shelf = new Shelf();
    a = shelf.new Slot();
    int all = a.room() + b.room();
    System.out.println(all);
  }
}
class Shelf {
  int room = 7;
  class Slot {
    int room() { return room; }
  }
}
