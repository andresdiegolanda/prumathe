import java.util.stream.*;
public class WhereItStops {
  public static void main(String[] args) {
    var list = Stream
        .iterate(1, n -> n * 2)
        .limit(4)
        .toList();
    System.out.println(list);
  }
}
