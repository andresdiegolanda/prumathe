import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    go(() -> size());
    go(() -> { size(); });
    go(() -> 7);
    System.out.println();
  }
  static int size() { return 7; }
  static void go(Runnable x) {
    System.out.print("r");
  }
  static void go(Supplier<Integer> x) {
    System.out.print("s");
  }
}
