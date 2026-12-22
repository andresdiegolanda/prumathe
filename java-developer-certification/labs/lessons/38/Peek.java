import java.util.*;

public class Peek {
  public static void main(String[] args) {
    long big = List.of("Emma", "Dune", "Faust").stream()
        .peek(t -> System.out.println("in " + t))
        .filter(t -> t.length() > 4)
        .peek(t -> System.out.println("out " + t))
        .mapToInt(String::length)
        .sum();
    System.out.println(big);
  }
}
