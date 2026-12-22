public class Main {
  public static void main(String[] args) {
    Thread p = new Thread(() -> { });
    Thread v = Thread.ofVirtual()
        .unstarted(() -> { });
    System.out.println(p.isVirtual()
        + " " + p.isDaemon());
    System.out.println(v.isVirtual()
        + " " + v.isDaemon());
  }
}
