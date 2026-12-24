public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Item { static void go() { } }
class Disc extends Item {
  @Override static void go() { }
}
record Book(int n) implements Runnable {
  @Override public void run() { }
  @Override public int n() { return 1; }
  @Override int getN() { return n; }
}
