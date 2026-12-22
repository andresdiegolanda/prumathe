public class InnerStatic {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    Shelf.Slot slot = new Shelf.Slot();
    System.out.println(slot.place());
  }
}

class Shelf {
  int room = 7;
  static class Slot {
    int n = 1;
    int place() { return n; }
  }
}
