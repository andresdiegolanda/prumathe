import java.util.ArrayList;
import java.util.List;

public class RawList {
  public static void main(String[] args) {
    List<String> titles = new ArrayList<>();
    List raw = titles;
    raw.add(310);
    System.out.println(titles.size());
    System.out.println(titles);
    String first = titles.get(0);
    System.out.println(first);
  }
}
