import java.util.concurrent.locks.*;
public class Main {
  public static void main(String[] args) {
    var box = new Object();
    var lock = new ReentrantLock();
    try {
      synchronized (box) {
        lock.lock();
        int n = 1 / 0;
        lock.unlock();
      }
    } catch (ArithmeticException e) {
      System.out.println(
          Thread.holdsLock(box) + " "
          + lock.isLocked());
    }
  } }
