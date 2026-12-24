public class Main {
  public static void main(String[] args) {
    var box = new Object();
    var same = box;
    synchronized (box.getClass()) {
      System.out.println(
          Thread.holdsLock(box));
    }
  }
}
