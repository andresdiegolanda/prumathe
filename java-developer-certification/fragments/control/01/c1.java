class Book {
  int pages;
}

public class Main {
  public static void main(String[] args) {
    int a = 310;
    int b = a;
    b = 500;
    Book x = new Book();
    x.pages = 310;
    Book y = x;
    y.pages = 500;
    System.out.println(a + " " + x.pages);
  }
}
