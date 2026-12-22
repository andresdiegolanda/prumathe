public class Main {
  public static void main(String[] args) {
    int n = -17;
    System.out.println(17 % -5);
    System.out.println(n % 5);
    System.out.println(n % -5);
    int m = Math.floorMod(n, 5);
    System.out.println(m);
  }
}
