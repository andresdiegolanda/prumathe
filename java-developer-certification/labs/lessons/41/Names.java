public class Names {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(() -> say("the task"), "t");
    t.run();
    t.start();
    t.join();
    say("the last line");
  }

  static void say(String what) {
    System.out.println(what + " runs in " + Thread.currentThread().getName());
  }
}
