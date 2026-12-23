import java.util.List;
public class Main {
  public static void main(String[] args) {
    List<Integer> days = List.of(14);
    Object any = days;
    @SuppressWarnings("unchecked")
    var titles = (List<String>) any;
    System.out.println(titles.size());
    String first = titles.get(0);
    System.out.println(first);
  }
}
