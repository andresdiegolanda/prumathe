public class Call {
  public static void main(String[] args) {
    Item item = new Book();
    item.lend(14);
    item.lend(1.5);
    item.lend(7, 14);
    item.lend("Ana");
  }
}
class Item {
  void say(String s) { System.out.println(s); }
  void lend(long n) { say("long"); }
  void lend(Object x) { say("Object"); }
  void lend(String s) { say("String"); }
  void lend(int... n) { say("int..."); }
}
class Book extends Item {
  void lend(long n) { say("long, in Book"); }
}
