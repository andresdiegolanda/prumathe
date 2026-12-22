public class Overflow {
  public static void main(String[] args) {
    int top = Integer.MAX_VALUE;
    System.out.println(top + 1);
    System.out.println(top + 1L);
    System.out.println(Math.addExact(top, 1));
  }
}
