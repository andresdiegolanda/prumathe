public class Main {
  public static void main(String[] args) {
    try {
      read("x");
    } catch (RuntimeException e) {
      System.out.println(e.getMessage());
    }
  }
  static void read(String s) {
    try {
      Integer.parseInt(s);
    } catch (NumberFormatException e) {
      throw new RuntimeException("one");
    } finally {
      System.out.print("two ");
    }
  }
}
