public class Main {
  public static void main(String[] args) {
    System.out.println(new Comic().all());
  }
}
class Item {
  String name() { return "item"; }
}
class Book extends Item {
  String name() { return "book"; }
}
class Comic extends Book {
  String name() { return "comic "; }
  String all() {
    return name() + ((Book) this).name();
  }
}
