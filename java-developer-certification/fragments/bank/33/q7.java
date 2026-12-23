public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
  static void show(int n) {
    Rule a = n -> { };
    Rule b = k -> show(n);
    Rule c = k -> { int n = k; };
    Rule d = m -> { };
    int m = 2;
  }
}
interface Rule {
  void of(int n);
}
