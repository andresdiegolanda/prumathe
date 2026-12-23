public class Main {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.days(5));
  }
}
class Item {
  String days(long n) { return "Item"; }
}
class Book extends Item {
  String days(int n) { return "int"; }
  String days(long n) { return "long"; }
}
