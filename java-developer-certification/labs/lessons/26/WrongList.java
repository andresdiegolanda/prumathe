public class WrongList {
  public static void main(String[] args) {
    System.out.println(new Book());
  }
}

sealed class Item permits Book, Map, Comic {}

sealed class Book extends Item {}

final class Comic extends Book {}

final class Map {}

non-sealed class Desk {}
