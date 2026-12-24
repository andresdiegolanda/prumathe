import java.util.concurrent.*;
public class Lost {
  static Phaser both = new Phaser(2);
  int count;
  void add() {
    int n = count;
    both.arriveAndAwaitAdvance();
    count = n + 1;
  }
  public static void main(String[] args) {
    var box = new Lost();
    new Thread(box::add, "t").start();
    box.add();
  }
}
