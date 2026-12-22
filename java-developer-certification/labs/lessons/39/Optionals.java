import java.util.*;

public class Optionals {
  public static void main(String[] args) {
    Optional<String> full = Optional.of("Emma"), none = Optional.empty();
    System.out.println(full.map(String::length) + " " + none.map(String::length));
    System.out.println(full.filter(t -> t.length() > 4) + " " + none.or(() -> Optional.of("Dune")));
    System.out.println(full.orElse(text("else")) + " " + full.orElseGet(() -> text("get")));
    full.ifPresent(System.out::println);
    none.ifPresentOrElse(System.out::println, () -> System.out.println("nobody"));
    System.out.println(Optional.ofNullable(null).isEmpty());
    System.out.println(none.orElseThrow());
  }

  static String text(String from) {
    System.out.println("called by " + from);
    return "Odas";
  }
}
