import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    Supplier<Runnable> s =
        () -> System.out.println();
    System.out.println("ok");
  }
}
