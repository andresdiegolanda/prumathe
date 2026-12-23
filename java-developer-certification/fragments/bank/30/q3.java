public class Main {
  public static void main(String[] args) {
    try {
      open();
    } catch (
        /* here */ e) {
      System.out.println("taken");
    }
  }
  static void open() throws Torn {
    throw new Torn();
  }
}
class Torn extends Exception { }
