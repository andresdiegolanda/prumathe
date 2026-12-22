public class NotLast {
  public static void main(String[] args) {
    lend("Dune", "Emma", 14);
  }

  static void lend(String... titles, int days) {
    System.out.println(titles.length + " for " + days);
  }
}
