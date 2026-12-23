public class WhoseX {
  public static void main(String[] args) {
    new Shelf().new Slot().show();
  }
}
class Shelf {
  int x = 1;
  class Slot {
    int x = 2;
    void show() {
      System.out.println(this.x);
      System.out.println(Shelf.this.x);
    }
  }
}
