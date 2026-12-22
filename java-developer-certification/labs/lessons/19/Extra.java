public class Extra {
  public static void main(String[] args) {
    System.out.println(new Book("Dune").title());
  }
}

record Book(String title) {
  static int made;
  int pages;
}
