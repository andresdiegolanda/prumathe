public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = Thread.ofVirtual().unstarted(
        () -> System.out.print("hi "));
    t.setName("t"); t.join();
    System.out.println("end");
  }
}
