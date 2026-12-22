public class Names {
  public static void main(String[] args) {
    new Shelf().new Slot().show(3);
  }
}
class Shelf {
  int x = 1;
  class Slot {
    int x = 2;
    void show(int x) {
      System.out.println(x);
      System.out.println(this.x);
      System.out.println(Shelf.this.x);
    }
  }
}
