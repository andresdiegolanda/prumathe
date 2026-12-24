import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var s = IntStream.of(4, 8);
    int a = s.max();
    System.out.println("ok");
  }
}
