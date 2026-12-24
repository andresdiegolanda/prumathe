public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = Thread.ofVirtual().unstarted(
        () -> System.out.print("hi "));
    // here
    System.out.println("end");
  }
}
