import java.util.*;
public class Main {
  public static void main(String[] args) {
    var names = List.of("Emma", "Faust");
    int n = names.stream()
        .reduce("",
            (x, s) -> x + s.length());
    System.out.println(n);
  }
}
