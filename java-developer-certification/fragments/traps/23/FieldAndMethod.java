public class FieldAndMethod {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.n);
    System.out.println(item.n());
  }
}
class Item {
  int n = 1;
  int n() { return n; }
}
class Book extends Item {
  int n = 2;
  int n() { return n; }
}
