public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Shelf {
  class Slot { }
  static class Tag { }
  Slot a = new Slot();
  static Slot b = new Slot();
  static Tag c = new Tag();
  void more() { a = new Slot(); }
}
