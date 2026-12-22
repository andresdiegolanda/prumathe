public class NotListed {
  public static void main(String[] args) {
    System.out.println(new Book());
  }
}

sealed class Item permits Book, Map {}

final class Book extends Item {}

class Map extends Item {}

final class Disc extends Item {}
