import java.util.*;
public class Main {
  public static void main(String[] args) {
    int total = List.of(1, 2, 3).stream()
        .limit(3).sum();
    System.out.println(total);
  }
}
