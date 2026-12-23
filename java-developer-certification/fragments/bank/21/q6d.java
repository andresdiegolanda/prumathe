public class Main {
  public static void main(String[] args) {
    new Shelf().new Slot().show(3);
  }
}
class Shelf {
  int x = 1;
  class Slot {
    int x = 2;
    void show(int x) {
      int y = ((Slot) this).x;
      System.out.println(y);
    }
  }
}
