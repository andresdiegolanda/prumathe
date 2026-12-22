public class Main {
  public static void main(String[] args) {
    Integer a = 500;
    int b = 500;
    Integer c = b;
    System.out.print((a == b) + " ");
    System.out.print((b == c) + " ");
    System.out.print(a.equals(c));
  }
}
