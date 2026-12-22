public class Main {
  public static void main(String[] args) {
    try {
      System.out.print("a");
      first();
      System.out.print("b");
    } catch (IllegalStateException e) {
      System.out.print("c");
    }
    System.out.println("d");
  }
  static void first() {
    second();
    System.out.print("e");
  }
  static void second() {
    throw new IllegalStateException();
  }
}
