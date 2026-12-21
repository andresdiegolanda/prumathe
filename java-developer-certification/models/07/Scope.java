public class Scope {
  public static void main(String[] args) {
    Book kept = make();
    make();
    System.out.println(kept.pages);
  }

  static Book make() {
    Book fresh = new Book();
    fresh.pages = 310;
    return fresh;
  }
}
class Book {
  int pages;
}
