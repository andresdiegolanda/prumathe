import java.util.concurrent.locks.*;
public class Main {
  public static void main(String[] args) {
    var k = new ReentrantLock();
    k.unlock(); k.lock();
    System.out.println("ok");
  }
}
