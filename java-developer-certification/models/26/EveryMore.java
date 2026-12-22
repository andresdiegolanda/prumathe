public class EveryMore {
  public static void main(String[] args) {
    System.out.println(days(new Map()));
  }
  static int days(Item item) {
    return switch (item) {
      case Book b -> 21;
      case Map m -> 7;
    };
  }
}
sealed interface Item { }
record Book() implements Item { }
record Map() implements Item { }
record Disc() implements Item { }
