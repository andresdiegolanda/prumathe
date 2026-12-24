import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var list = Stream.iterate(1,
        n -> n < 20, n -> n * 3).toList();
    System.out.println(list);
  }
}
