public class Fixed {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.print(item.days + " ");
    System.out.print(item.max() + " ");
    item.show();
  }
}
class Item {
  int days = 21;
  static int max() { return 3; }
  private int code() { return 1; }
  void show() {
    System.out.println(code());
  }
}
class Book extends Item {
  int days = 7;
  static int max() { return 5; }
  int code() { return 2; }
}
