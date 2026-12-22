public class Once {
  public static void main(String[] args) {
    int n = 5;
    while (n < 5) {
      System.out.println("while " + n);
      n++;
    }
    do {
      System.out.println("do " + n);
      n++;
    } while (n < 5);
    System.out.println(n);
  }
}
