import java.util.stream.*;
public class AllOfThem {
  public static void main(String[] args) {
    var list = Stream.of(474, 96, 310)
        .sorted()
        .limit(1)
        .toList();
    System.out.println(list);
  }
}
