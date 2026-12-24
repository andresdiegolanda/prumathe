public class Main {
  public static void main(String[] args) {
    int n = 0;
    outer:
    while (n < 12) {
      do {
        n += 3;
        if (n == 6) continue outer;
        if (n > 8) break outer;
      } while (n < 6);
      n += 2;
    }
    System.out.println(n);
  }
}
