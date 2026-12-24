import java.util.stream.*;
public class ClosedList {
  public static void main(String[] args) {
    var list = Stream.of(21, 14).toList();
    System.out.println(list);
    list.add(7);
  }
}
