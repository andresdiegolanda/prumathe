public class Main {
  public static void main(String[] args) {
    Runnable r = () -> { };
    var p = new Thread(r);
    var v = Thread.ofVirtual()
        .unstarted(r);
    v.setDaemon(true);
    System.out.println("ok");
  }
}
