public class NotStarted {
  public static void main(String[] args)
      throws Exception {
    var t = Thread.ofVirtual().name("v")
        .unstarted(() ->
            System.out.println("task"));
    t.join();
    System.out.println(t.getState());
  }
}
