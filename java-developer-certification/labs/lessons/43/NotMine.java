import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class NotMine {
  public static void main(String[] args) {
    Lock lock = new ReentrantLock();
    lock.lock();
    lock.unlock();
    System.out.println("taken and given back");
    lock.unlock();
  }
}
