import java.util.ArrayList;
import java.util.List;

public class Copies {
  public static void main(String[] args) {
    List<String> titles = new ArrayList<>();
    titles.add("Dune");
    Open open = new Open(titles);
    Closed closed = new Closed(titles);
    titles.add("Emma");
    System.out.println(open.titles().size() + " " + closed.titles().size());
    open.titles().clear();
    System.out.println(open.titles().size() + " " + closed.titles().size());
    closed.titles().clear();
  }
}

final class Open {
  private final List<String> titles;

  Open(List<String> t) {
    titles = t;
  }

  List<String> titles() {
    return titles;
  }
}

final class Closed {
  private final List<String> titles;

  Closed(List<String> t) {
    titles = List.copyOf(t);
  }

  List<String> titles() {
    return titles;
  }
}
