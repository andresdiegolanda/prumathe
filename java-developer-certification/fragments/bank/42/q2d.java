public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = Thread.ofVirtual().unstarted(
        () -> System.out.print("hi "));
    t.start(); t.join(0);
    System.out.println("end");
  }
}
