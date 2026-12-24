import java.util.concurrent.locks.*;
public class Main {
  public static void main(String[] args) {
    var k = new ReentrantLock();
    k.lock(); k.unlock(); k.unlock();
    System.out.println("ok");
  }
}
