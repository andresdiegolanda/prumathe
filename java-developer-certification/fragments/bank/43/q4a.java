public class Main {
  public static void main(String[] args) {
    var box = new Object();
    var same = box;
    synchronized (new Object()) {
      System.out.println(
          Thread.holdsLock(box));
    }
  }
}
