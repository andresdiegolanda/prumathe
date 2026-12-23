public class Main {
  public static void main(String[] args) {
    String s = same("Dune");
    System.out.println(s);
  }
  static <T> T same(T x) {
    return x;
  }
}
