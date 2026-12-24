import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<String> a = List.of("b", "a");
    String[] x = a.toArray(new Object[0]);
    System.out.println(x.length);
  }
}
