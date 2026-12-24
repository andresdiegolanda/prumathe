import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var list = Stream.of(2, 1).toList();
    System.out.print(list.size() + " ");
    list.sort(null);
    System.out.println(list);
  }
}
