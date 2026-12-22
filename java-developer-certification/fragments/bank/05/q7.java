public class Main {
  public static void main(String[] args) {
    int a = Integer.parseInt("+12");
    System.out.println(a);
    Integer b = Integer.valueOf("12 ");
    System.out.println(a == b);
  }
}
