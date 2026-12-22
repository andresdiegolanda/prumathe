public class Main {
  public static void main(String[] args) {
    Integer a = 128;
    Integer b = 128;
    Integer c = -128;
    Integer d = -128;
    System.out.println(a == b);
    System.out.println(a.equals(c));
    System.out.println(c == d);
    System.out.println(a == c);
  }
}
