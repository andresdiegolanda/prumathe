public class Main {
  public static void main(String[] args) {
    new Shelf().new Slot().show();
  }
}
class Item { int n = 1; }
class Shelf {
  int n = 2;
  int room = 5;
  class Slot extends Item {
    void show() {
      System.out.print(n + " ");
      System.out.print(room + " ");
      System.out.println(Shelf.this.n);
    }
  }
}
