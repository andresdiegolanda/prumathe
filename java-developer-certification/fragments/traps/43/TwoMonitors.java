public class TwoMonitors {
  public static void main(String[] args) {
    var m = new TwoMonitors();
    synchronized (TwoMonitors.class) {
      System.out.println(
          Thread.holdsLock(m));
    }
  }
}
