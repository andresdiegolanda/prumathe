public class WaysCaught {
  public static void main(String[] args) {
    read("x");
    System.out.println("open");
  }
  static void read(String s) {
    try {
      int n = 310 / Integer.parseInt(s);
      System.out.println(n);
    } catch (NumberFormatException e) {
      System.out.println("not a number");
    } finally {
      System.out.println("read");
    }
    System.out.println("next");
  }
}
