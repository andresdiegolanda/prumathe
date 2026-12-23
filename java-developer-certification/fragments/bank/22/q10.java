public class Main {
  public static void main(String[] args) {
    System.out.println(new Book().size);
  }
}
class Item {
  int size = name().length();
  String name() { return "item"; }
}
class Book extends Item {
  String title = "Emma!";
  String name() { return title; }
}
