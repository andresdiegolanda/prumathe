import java.util.concurrent.locks.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var lock = new ReentrantLock();
    var t = new Thread(() -> {
      try { lock.unlock(); }
      catch (RuntimeException e) {
        System.out.print("no ");
      }
    });
    lock.lock();
    t.start(); t.join();
    lock.unlock();
    System.out.println("end");
  }
}
