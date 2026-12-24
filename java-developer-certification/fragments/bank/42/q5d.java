public class Main {
  public static void main(String[] args) {
    Runnable r = () -> { };
    Thread t =
        Thread.ofPlatform().unstarted(r);
    System.out.println(t.isVirtual());
  }
}
