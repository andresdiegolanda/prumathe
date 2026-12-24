public class Main {
  public static void main(String[] args) {
    var box = new Object();
    var same = box;
    synchronized (/* here */) {
      System.out.println(
          Thread.holdsLock(box));
    }
  }
}
