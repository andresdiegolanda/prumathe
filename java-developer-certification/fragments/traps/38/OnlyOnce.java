import java.util.stream.*;
public class OnlyOnce {
  public static void main(String[] args) {
    var s = Stream.of("Emma", "Dune");
    System.out.println(s.toList());
    System.out.println(s.toList());
  }
}
