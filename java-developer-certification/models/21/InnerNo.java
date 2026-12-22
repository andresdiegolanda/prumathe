public class InnerNo {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    Shelf.Slot slot = new Shelf.Slot();
    System.out.println(slot.place());
  }
}

class Shelf {
  int room = 7;
  class Slot {
    int n = 1;
    int place() { return room * 10 + n; }
  }
}
