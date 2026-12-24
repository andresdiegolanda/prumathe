public class Main {
  public static void main(String[] args) {
    var v = Thread.ofVirtual()
        .unstarted(() -> { });
    v.setPriority(10);
    System.out.println(v.getPriority()
        + " " + v.isDaemon());
  }
}
