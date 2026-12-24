public class ByHand {
  public static void main(String[] args) {
    var t = new Thread(() ->
        System.out.println(Thread
            .currentThread().getName()));
    t.run();
  }
}
