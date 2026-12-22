public class NoDefault {
  public static void main(String[] args) {
    System.out.println(new Book().title + new Map().title);
  }
}

class Item {
  String title;

  Item(String t) {
    title = t;
  }
}

class Book extends Item {}

class Map extends Item {
  Map() {
    title = "Lima";
  }
}
