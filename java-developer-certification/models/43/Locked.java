import java.util.concurrent.locks.*;
public class Locked {
  int count;
  Lock lock = new ReentrantLock();
  void add() {
    lock.lock();
    try { count = count + 1; }
    finally { lock.unlock(); }
  }
  public static void main(String[] args)
      throws Exception {
    var box = new Locked();
    var a = new Thread(box::add, "a");
    var b = new Thread(box::add, "b");
    a.start(); b.start();
    a.join(); b.join(); } }
