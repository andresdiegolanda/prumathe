import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    List<Integer> a = IntStream.of(1, 2)
        ; // here
    System.out.println(a);
  }
}
