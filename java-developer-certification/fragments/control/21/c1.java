public class Main {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    Shelf.Slot slot = shelf.new Slot();
    slot.add();
    System.out.print(shelf.books + " ");
    System.out.println(slot.books);
  }
}

class Shelf {
  int books = 3;

  class Slot {
    int books = 1;

    void add() {
      books++;
      Shelf.this.books += 10;
    }
  }
}
