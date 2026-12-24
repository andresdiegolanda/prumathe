import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var o = Stream.of(3, 5)
        .filter(n -> n % 2 == 0)
        .findFirst();
    System.out.print(o.isPresent() + " ");
    System.out.println(o.get());
  }
}
