import java.util.*;
public class OneByOne {
  public static void main(String[] args) {
    List.of("a", "b", "c")
        .parallelStream()
        .forEachOrdered(s ->
            System.out.println(s));
  }
}
