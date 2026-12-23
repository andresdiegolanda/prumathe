public class Main {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    Shelf.Slot a = shelf.new Slot();
    a.add();
    shelf.new Slot().add();
    System.out.print(shelf.books + " ");
    System.out.println(a.n);
  }
}
class Shelf {
  int books = 3;
  class Slot {
    int n = 1;
    void add() { n++; books++; }
  }
}
