public class Main {
  public static void main(String[] args) {
    Book[] a = {new Book(), new Book()};
    Book[] b = a.clone();
    b[0].pages = 90;
    b[1] = new Book();
    b[1].pages = 45;
    System.out.print(a[0].pages + " ");
    System.out.print(a[1].pages);
  }
}

class Book {
  int pages;
}
