public class Main {
  public static void main(String[] args) {
    System.out.println(days());
  }
  static int days() {
    int n = 5;
    try {
      return n++;
    } finally {
      n = n * 10;
      System.out.print(n + " ");
    }
  }
}
