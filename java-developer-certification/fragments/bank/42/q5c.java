public class Main {
  public static void main(String[] args) {
    Runnable r = () -> { };
    Thread t =
        Thread.ofVirtual().unstarted(r);
    System.out.println(t.isVirtual());
  }
}
