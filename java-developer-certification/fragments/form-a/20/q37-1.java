public class Main {
  public static void main(String[] args) {
    for (Kind k : Kind.values())
      System.out.print(k.fee() + " ");
  }
}
enum Kind {
  MAP(7) {
    int fee() { return super.fee() * 2; }
  },
  DISC(3) {
    int fee(int days) { return days; }
  };
  private final int n;
  Kind(int n) { this.n = n; }
  int fee() { return n; }
}
