public class Parse {
  public static void main(String[] args) {
    int a = Integer.parseInt("127");
    Integer b = Integer.valueOf("127");
    Integer c = Integer.valueOf(127);
    System.out.println(a == b);
    System.out.println(b == c);
    System.out.println(b.equals(a));
  }
}
