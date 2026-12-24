import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    Stream.of("a", "bb", "cc").collect(
        Collectors.toMap(
            s -> s.length() + s.length(),
            s -> 1));
    System.out.println("ok");
  }
}
