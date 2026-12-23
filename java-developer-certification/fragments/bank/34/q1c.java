import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    Consumer<String> f =
        s -> s.length();
    System.out.println("ok");
  }
}
