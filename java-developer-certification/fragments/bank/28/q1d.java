import java.util.*;
public class Main {
  public static void main(String[] args) {
    var t = List.of("Dune");
    System.out.println(size(t));
  }
  static int size(
      List<? extends CharSequence> all) {
    return all.size();
  }
}
