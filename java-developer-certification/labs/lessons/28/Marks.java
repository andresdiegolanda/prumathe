import java.util.ArrayList;
import java.util.List;

public class Marks {
  public static void main(String[] args) {
    System.out.println(all(List.of("Dune"), List.of("Emma")).size());
    System.out.println(new Shelf().old());
    System.out.println(read().get(0));
  }

  @SafeVarargs
  static <T> List<T> all(List<T>... lists) {
    List<T> joined = new ArrayList<>();
    for (List<T> one : lists) joined.addAll(one);
    return joined;
  }

  @SuppressWarnings("unchecked")
  static List<String> read() {
    Object any = List.of("Ulysses");
    return (List<String>) any;
  }
}

class Shelf {
  @Deprecated
  int old() {
    return 7;
  }
}
