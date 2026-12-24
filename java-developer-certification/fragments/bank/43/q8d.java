public class Main {
  static synchronized void all(Object x) {
    System.out.println(
        Thread.holdsLock(x));
  }
  public static void main(String[] args) {
    Object x =
        Main.class.getSimpleName();
    all(x);
  }
}
