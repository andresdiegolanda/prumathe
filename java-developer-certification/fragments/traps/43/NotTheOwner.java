import java.util.concurrent.locks.*;
public class NotTheOwner {
  public static void main(String[] args) {
    var lock = new ReentrantLock();
    lock.lock();
    lock.unlock();
    lock.unlock();
  }
}
