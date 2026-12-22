public class Main {
  public static void main(String[] args) {
    Item item = new Atlas();
    int days = switch (item) {
      case Book b -> 21;
      case Map m -> 7;
    };
    System.out.println(days);
  }
}

sealed interface Item { }
record Book() implements Item { }
non-sealed class Map implements Item { }
class Atlas extends Map { }
