public class Main {
  public static void main(String[] args) {
    Sum s = (a, b) -> { return a + b };
    System.out.println(s.of(3, 4));
  }
}
interface Sum {
  int of(int a, int b);
}
