public class Refused {
  public static void main(String[] args) {
    try {
      System.out.println(Integer.parseInt("x"));
    } catch (IllegalArgumentException e) {
      System.out.println("argument");
    } catch (NumberFormatException e) {
      System.out.println("number");
    }
    try {
      System.out.println(Integer.parseInt("x"));
    } catch (NumberFormatException | NullPointerException e) {
      e = new NullPointerException();
    }
  }
}
