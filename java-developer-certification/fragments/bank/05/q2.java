public class Main {
  public static void main(String[] args) {
    Double a = 1.0;
    Character b = 'x', d = 'x';
    Long c = 100L;
    Integer e = 1000, f = 1000;
    System.out.println(a == (Double) 1.0);
    System.out.println(b == d);
    System.out.println(c == (Long) 100L);
    System.out.println(e == f);
  }
}
