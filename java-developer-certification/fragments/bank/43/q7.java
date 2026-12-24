public class Main {
  synchronized void one() {
    System.out.println(
        Thread.holdsLock(this) + " "
        + Thread.holdsLock(Main.class));
  }
  public static void main(String[] args) {
    var m = new Main();
    m.one();
  }
}
