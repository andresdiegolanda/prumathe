import java.util.concurrent.locks.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var lock = new ReentrantLock();
    var t = new Thread(() ->
        System.out.print(
            lock.tryLock() + " "));
    lock.lock();
    t.start();
    t.join();
    System.out.println(lock.tryLock());
  }
}
