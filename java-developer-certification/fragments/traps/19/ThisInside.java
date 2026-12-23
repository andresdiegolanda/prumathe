public class ThisInside {
  public static void main(String[] args) {
    Book book = new Book(-5);
  }
}
record Book(int pages) {
  Book {
    if (pages < 1) this.pages = 1;
  }
}
