public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = Thread.ofVirtual().unstarted(
        () -> System.out.print("hi "));
    System.out.print(t.getState() + " ");
    t.start();
    t.join();
    System.out.println(t.getState());
  }
}
