public class Funnel {
  public static void main(String[] args) {
    int days = days(new Book(120));
    System.out.println(days);
  }
  static int days(Item item) {
    return switch (item) {
      case Book(int p) when p > 300 -> 28;
      case Book b -> 21;
      case Map m -> 7;
    };
  }
}
sealed interface Item { }
record Book(int pages) implements Item { }
record Map() implements Item { }
