public class OnlyTheLast {
  public static void main(String[] args) {
    try {
      open();
    } catch (RuntimeException e) {
      System.out.println(e.getMessage());
    }
  }
  static void open() {
    try {
      throw new RuntimeException("first");
    } finally {
      throw new RuntimeException("last");
    }
  }
}
