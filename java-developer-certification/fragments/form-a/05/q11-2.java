public class Main {
  public static void main(String[] args) {
    Integer fee = null;
    boolean a = fee != null && fee > 5;
    boolean b = fee == null || fee > 5;
    boolean c = fee != null & fee > 5;
    boolean d = fee == null | a;
    System.out.println(a + " " + b);
    System.out.println(c + " " + d);
  }
}
