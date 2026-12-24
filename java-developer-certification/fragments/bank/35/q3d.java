import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<String> a =
        new ArrayList<>(Set.of("b"));
    a.sort(null);
    System.out.println("ok");
  }
}
