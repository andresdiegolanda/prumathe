public class NoObject {
  int books = 3;

  public static void main(String[] args) {
    System.out.println(books);
    count();
    System.out.println(this.books);
  }

  void count() {
    books++;
  }
}
