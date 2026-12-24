public class AnotherLock {
  public static void main(String[] args) {
    var a = new Object();
    var b = new Object();
    synchronized (a) {
      System.out.println(
          Thread.holdsLock(b));
    }
  }
}
