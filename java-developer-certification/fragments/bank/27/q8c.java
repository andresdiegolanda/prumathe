public class Main {
  public static void main(String[] args) {
    System.out.println(of(new Disc()));
  }
  static int of(Item item) {
    return switch (item) {
      case Disc d -> 1;
      case Book b when b.n() < 9 -> 2;
      case Book(int n) when n >= 9 -> 3;
    };
  }
}
sealed interface Item { }
record Book(int n) implements Item { }
record Disc() implements Item { }
