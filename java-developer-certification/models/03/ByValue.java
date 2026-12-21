public class ByValue {
  public static void main(String[] args) {
    int pages = 310;
    grow(pages);
    System.out.println(pages);
  }

  static void grow(int n) {
    n = n + 90;
  }
}
