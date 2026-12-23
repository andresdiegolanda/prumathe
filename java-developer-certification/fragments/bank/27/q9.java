public class Main {
  public static void main(String[] args) {
    Kind kind = null;
    int days = switch (kind) {
      case Book b -> 21;
      case Disc d -> 7;
    };
    System.out.println(days);
  }
}
sealed interface Kind { }
record Book() implements Kind { }
record Disc() implements Kind { }
