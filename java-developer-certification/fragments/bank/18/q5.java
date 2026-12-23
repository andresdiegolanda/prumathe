public class Main {
  public static void main(String[] args) {
    final int[] a = {1};
    final var b = new StringBuilder("x");
    a = new int[2];
    a[0] = 2;
    b.append("y");
    b = null;
  }
}
