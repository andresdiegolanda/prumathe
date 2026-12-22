public class FromCatch {
  public static void main(String[] args) {
    try {
      lend();
    } catch (RuntimeException e) {
      System.out.println("main: " + e.getMessage());
    }
  }

  static void lend() {
    try {
      throw new IllegalStateException("one");
    } catch (IllegalStateException e) {
      System.out.println("first catch");
      throw new IllegalArgumentException("two");
    } catch (IllegalArgumentException e) {
      System.out.println("second catch");
    } finally {
      System.out.println("finally");
    }
  }
}
