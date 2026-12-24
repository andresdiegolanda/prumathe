import java.util.*;
public class NotFound {
  public static void main(String[] args) {
    var days = List.of(7, 14, 21);
    int at = Collections.binarySearch(
        days, 10);
    System.out.println(at);
  }
}
