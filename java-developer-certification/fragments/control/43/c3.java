import java.util.concurrent.locks.*;

public class Main {
  public static void main(String[] args) {
    Lock lock = new ReentrantLock();
    try {
      lock.unlock();
      System.out.println("unlocked");
    } catch (IllegalStateException e) {
      System.out.println("caught");
    }
  }
}
