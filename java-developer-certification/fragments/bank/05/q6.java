public class Main {
  public static void main(String[] args) {
    Long big = 7L;
    int n = 7;
    System.out.println(big == n);
    System.out.println(big.equals(n));
    System.out.println(big.equals(null));
    System.out.println(big.equals(7L));
  }
}
