public class AlwaysDaemon {
  public static void main(String[] args) {
    var v = Thread.ofVirtual()
        .unstarted(() -> { });
    System.out.println(v.isDaemon());
    v.setDaemon(false);
  }
}
