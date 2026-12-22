public class Main {
  public static void main(String[] args) {
    int top = Integer.MAX_VALUE;
    System.out.println(top + 1);
    System.out.println(-top - 2);
    System.out.println(Math.abs(top + 1));
    int n = Math.addExact(top, 1);
    System.out.println(n);
  }
}
