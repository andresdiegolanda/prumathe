public class HalfTheTypes {
  public static void main(String[] args) {
    Sum sum = (int a, b) -> a + b;
    System.out.println(sum.of(3, 4));
  }
}
interface Sum {
  int of(int a, int b);
}
