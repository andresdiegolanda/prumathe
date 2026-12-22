public class Covers {
  public static void main(String[] args) {
    System.out.println(days(new Disc(60)) + " " + days(new Book("Dune")));
  }

  static int days(Item item) {
    return switch (item) {
      case Book b -> 21;
      case Digital d -> 2;
    };
  }
}

sealed interface Item {}

record Book(String title) implements Item {}

sealed interface Digital extends Item {}

record Disc(int minutes) implements Digital {}

record File(int size) implements Digital {}
