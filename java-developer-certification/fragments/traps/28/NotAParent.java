import java.util.List;
public class NotAParent {
  public static void main(String[] args) {
    List<String> titles = List.of("Dune");
    List<Object> all = titles;
  }
}
