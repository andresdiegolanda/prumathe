public class Main {
  public static void main(String[] args) {
    try {
      System.out.print("a ");
      throw new IllegalStateException();
    } catch (IllegalStateException e) {
      System.out.print("b ");
      throw new Error();
    } finally {
      System.out.print("c ");
      throw new ArithmeticException();
    }
  }
}
