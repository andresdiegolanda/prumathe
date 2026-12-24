public class Main {
  public static void main(String[] args) {
    var t = Thread.currentThread();
    t.interrupt();
    System.out.print(
        t.isInterrupted() + " ");
    System.out.print(
        Thread.interrupted() + " ");
    System.out.println(
        t.isInterrupted());
  }
}
