public class Main {
  public static void main(String[] args) {
    System.out.println(new Book().read());
  }
}
class Item {
  int days = 21;
}
class Book extends Item {
  int days = 7;
  int read() {
    return ((Book) this).days;
  }
}
