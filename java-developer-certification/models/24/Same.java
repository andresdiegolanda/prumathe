public class Same {
  public static void main(String[] args) {
    Book a = new Book();
    Object b = new Book();
    System.out.println(a == b);
    System.out.println(a.equals(b));
  }
}

class Book {
  int pages = 310;
}
