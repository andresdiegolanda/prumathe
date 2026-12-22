public class Main {
  public static void main(String[] args) {
    Item i = new Book();
    System.out.print(i.name + i.name());
    System.out.println(i.kind());
  }
}

class Item {
  String name = "a";
  String name() { return "b"; }
  static String kind() { return "c"; }
}

class Book extends Item {
  String name = "x";
  String name() { return "y"; }
  static String kind() { return "z"; }
}
