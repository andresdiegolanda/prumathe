public class NeverABook {
  public static void main(String[] args) {
    String title = "Dune";
    boolean yes = title instanceof Book;
  }
}
class Book { }
