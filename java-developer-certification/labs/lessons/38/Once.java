import java.util.stream.*;

public class Once {
  public static void main(String[] args) {
    Stream<String> s = Stream.of("Emma", "Dune");
    Stream<String> loud = s.map(String::toUpperCase);
    System.out.println(loud.count());
    s.forEach(System.out::println);
  }
}
