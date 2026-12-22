import java.util.*;
import java.util.stream.*;

public class Flatten {
  public static void main(String[] args) {
    List<String> lines = List.of("Emma Dune", "Faust");
    System.out.println(lines.stream().map(l -> l.split(" ")).count());
    System.out.println(lines.stream().flatMap(l -> Stream.of(l.split(" "))).toList());
    System.out.println(lines.stream().flatMapToInt(String::chars).filter(c -> c == 'm').count());
    System.out.println(Stream.of(1, 2, 3).<Integer>mapMulti((n, out) -> { if (n != 2) { out.accept(n); out.accept(n * 10); } }).toList());
  }
}
