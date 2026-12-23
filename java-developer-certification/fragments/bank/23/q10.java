public class Main {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.print(item.n + " ");
    System.out.println(item.get());
  }
}
class Item {
  int n = 1;
  int get() { return n; }
}
class Book extends Item {
  int n = 5;
  int get() { return n + super.get(); }
}
