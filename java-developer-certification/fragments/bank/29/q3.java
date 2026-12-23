public class Main {
  public static void main(String[] args) {
    try {
      check(0);
    } catch (RuntimeException e) {
      System.out.print("a ");
    } catch (Exception e) {
      System.out.print("b ");
    } finally {
      System.out.println("c");
    }
  }
  static void check(int n) {
    if (n == 0) throw new Error();
  }
}
