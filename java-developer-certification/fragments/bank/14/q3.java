public class Main {
  public static void main(String[] args) {
    int n = 0;
    do {
      int half = n / 2;
      n++;
    } while (half < 1);
    System.out.println(n);
  }
}
