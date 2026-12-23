public class Main {
  public static void main(String[] args) {
    new Book();
  }
  static int say(int n) {
    System.out.print(n);
    return n;
  }
}
class Item {
  int a = Main.say(1);
  Item(int n) { Main.say(2); }
}
class Book extends Item {
  int b = Main.say(3);
  Book() { super(Main.say(4)); }
}
