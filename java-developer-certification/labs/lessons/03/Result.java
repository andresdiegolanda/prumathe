public class Result {
  public static void main(String[] args) {
    int pages = 310;
    plus(pages);
    System.out.println(pages);
    pages = plus(pages);
    System.out.println(pages);
  }

  static int plus(int n) {
    return n + 90;
  }
}
